// =====================================================================
// VEÍCULO ANIMADO & TRAJETO ILUSTRATIVO (BH -> DESTINO SELECIONADO)
// =====================================================================

let vehicleAnimFrame = null;
let vehicleStartTime = 0;
let currentRoutePoints = null;

function stopVehicleAnimation() {
    if (vehicleAnimFrame !== null) {
        cancelAnimationFrame(vehicleAnimFrame);
        vehicleAnimFrame = null;
    }
}

function getQuadraticBezierPoint(p0, p1, p2, t) {
    const u = 1 - t;
    return {
        x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
        y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
}

function getQuadraticBezierTangent(p0, p1, p2, t) {
    const u = 1 - t;
    return {
        dx: 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x),
        dy: 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y)
    };
}

function buildIllustrativeRoute(place) {
    const origin = (typeof getStateConfig === "function" && getStateConfig(place?.state)?.capitalCoords) || BH_COORDS;
    const p0 = { x: origin.x * 10, y: origin.y * 8 };
    const p2 = { x: place.x * 10, y: place.y * 8 };

    const mx = (p0.x + p2.x) * 0.5;
    const my = (p0.y + p2.y) * 0.5;
    const vx = p2.x - p0.x;
    const vy = p2.y - p0.y;
    const dist = Math.hypot(vx, vy) || 1;

    // Curva suave ilustrativa (nunca apresentada como rota rodoviária real)
    const arcOffset = Math.min(65, Math.max(18, dist * 0.22));
    const nx = -vy / dist;
    const ny = vx / dist;
    const dir = ny <= 0 ? 1 : -1;

    const p1 = {
        x: Math.max(40, Math.min(960, mx + nx * arcOffset * dir)),
        y: Math.max(40, Math.min(760, my + ny * arcOffset * dir))
    };

    return { p0, p1, p2, dist };
}

function positionCarAt(t) {
    const carEl = document.getElementById("animated-car");
    if (!carEl || !currentRoutePoints) return;

    const { p0, p1, p2 } = currentRoutePoints;
    const pos = getQuadraticBezierPoint(p0, p1, p2, t);
    const tan = getQuadraticBezierTangent(p0, p1, p2, t);

    let angleDeg = (Math.atan2(tan.dy, tan.dx) * 180) / Math.PI;
    let flipX = 1;
    if (tan.dx < 0) {
        flipX = -1;
        angleDeg += 180;
    }

    carEl.setAttribute(
        "transform",
        `translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(${flipX}, 1)`
    );
}

function updateVehicleRoute() {
    const layer = document.getElementById("illustrative-route-layer");
    const pathEl = document.getElementById("illustrative-route-path");
    const carEl = document.getElementById("animated-car");
    const badgeEl = document.getElementById("illustrative-route-badge");

    if (!layer || !pathEl || !carEl) return;

    const fxEnabled = typeof gfxState !== "undefined" ? gfxState.enabled : false;
    const place = selectedPlaceId && typeof placesMap !== "undefined" ? placesMap.get(selectedPlaceId) : null;
    const origin = (typeof getStateConfig === "function" && getStateConfig(place?.state)?.capitalCoords) || BH_COORDS;
    const placeDist = place ? (place.distCapital ?? place.distBH ?? 0) : 0;

    if (!fxEnabled || !place || placeDist === 0 || (Math.abs(place.x - origin.x) < 0.2 && Math.abs(place.y - origin.y) < 0.2)) {
        stopVehicleAnimation();
        layer.classList.add("hidden");
        currentRoutePoints = null;
        return;
    }

    currentRoutePoints = buildIllustrativeRoute(place);
    const { p0, p1, p2, dist } = currentRoutePoints;
    const dAttr = `M ${p0.x.toFixed(1)},${p0.y.toFixed(1)} Q ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    pathEl.setAttribute("d", dAttr);

    if (badgeEl) {
        const mid = getQuadraticBezierPoint(p0, p1, p2, 0.5);
        badgeEl.setAttribute("transform", `translate(${mid.x.toFixed(1)}, ${(mid.y - 12).toFixed(1)})`);
    }

    layer.classList.remove("hidden");

    const vehicleEnabled = typeof isFeatureActive === "function" ? isFeatureActive("vehicle") : false;
    const motionAllowed = typeof isMotionAllowed === "function" ? isMotionAllowed() : false;

    if (!vehicleEnabled) {
        stopVehicleAnimation();
        carEl.classList.add("hidden");
        return;
    }

    carEl.classList.remove("hidden");

    if (!motionAllowed) {
        stopVehicleAnimation();
        positionCarAt(0.5);
        return;
    }

    stopVehicleAnimation();
    const travelMs = Math.max(2400, Math.min(5400, 1800 + dist * 6));
    const pauseMs = 650;
    const cycleMs = travelMs + pauseMs;
    vehicleStartTime = performance.now();

    function step(now) {
        if (!currentRoutePoints || !isFeatureActive("vehicle") || !isMotionAllowed()) {
            stopVehicleAnimation();
            return;
        }
        const elapsed = (now - vehicleStartTime) % cycleMs;
        const rawT = Math.min(1, elapsed / travelMs);
        // Ease in-out cúbico suave
        const t = rawT < 0.5
            ? 4 * rawT * rawT * rawT
            : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

        positionCarAt(t);
        vehicleAnimFrame = requestAnimationFrame(step);
    }

    positionCarAt(0);
    vehicleAnimFrame = requestAnimationFrame(step);
}
