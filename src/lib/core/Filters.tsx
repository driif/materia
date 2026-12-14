/**
 * Lighting and surface filters shared by every piece; MateriaRoot mounts them once.
 * Light comes from the top left (azimuth 225°), as from a window above the workbench.
 */
export function Filters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {/* Raised pieces: the silhouette, blurred into a height field and lit, so chipped edges
            catch light and the far rim falls into shade. */}
        {bevel('ma-bevel-marble-sm', { blur: 1.6, scale: 3.2, spec: 0.7, exp: 22, light: '#ffffff' })}
        {bevel('ma-bevel-marble-md', { blur: 2.6, scale: 4.5, spec: 0.75, exp: 24, light: '#ffffff' })}
        {bevel('ma-bevel-marble-lg', { blur: 5, scale: 7, spec: 0.55, exp: 26, light: '#ffffff' })}
        {bevel('ma-bevel-oak-sm', { blur: 1.4, scale: 3, spec: 0.3, exp: 14, light: '#ffdcb6' })}
        {bevel('ma-bevel-oak-md', { blur: 2.2, scale: 4, spec: 0.28, exp: 14, light: '#ffdcb6' })}
        {bevel('ma-bevel-oak-lg', { blur: 4.5, scale: 6, spec: 0.22, exp: 14, light: '#ffdcb6' })}
        {/* Carved-in grooves: the same field lit from the opposite side reads as concave. */}
        {bevel('ma-sunken-marble', { blur: 2.4, scale: 4, spec: 0.2, exp: 20, light: '#ffffff', azimuth: 45, elevation: 58 })}
        {bevel('ma-sunken-oak', { blur: 2.2, scale: 4, spec: 0.1, exp: 14, light: '#ffdcb6', azimuth: 45, elevation: 58 })}

        {/* Letters cut into a light surface: a shadow under the upper wall, a lit lower lip. */}
        {carve('ma-carve-light', { shadow: '#061c1c', shadowOpacity: 0.9, lip: '#ffffff', lipOpacity: 0.95 })}
        {/* Letters cut through dark stain into pale wood: deep shadow, a faint warm lip. */}
        {/* Kept light: at small sizes the inner shadow covers most of each stroke. */}
        {carve('ma-carve-dark', { shadow: '#000000', shadowOpacity: 0.45, lip: '#ffc890', lipOpacity: 0.16, dy: 0.8 })}

        {/* Pyrography: ragged letter edges, a charred groove and a scorched halo in the wood. */}
        {burn('ma-burn', false)}
        {burn('ma-burn-ember', true)}

        {/* Light escaping a crack: a tight core and a soft spill. Regions in the fracture svg's own
            0–100 space, since a short crack's bounding box would clip its spill to a patch. */}
        <filter id="ma-crack-glow" filterUnits="userSpaceOnUse" x="-50" y="-50" width="200" height="200">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <filter id="ma-crack-spill" filterUnits="userSpaceOnUse" x="-50" y="-50" width="200" height="200">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
    </svg>
  );
}

function bevel(
  id: string,
  o: {
    blur: number;
    scale: number;
    spec: number;
    exp: number;
    light: string;
    azimuth?: number;
    elevation?: number;
  },
) {
  const light = <feDistantLight azimuth={o.azimuth ?? 225} elevation={o.elevation ?? 52} />;
  return (
    <filter id={id} x="-4%" y="-8%" width="108%" height="116%" colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation={o.blur} result="height" />
      <feDiffuseLighting in="height" surfaceScale={o.scale} diffuseConstant="1.14" lightingColor={o.light} result="diffuse">
        {light}
      </feDiffuseLighting>
      <feSpecularLighting
        in="height"
        surfaceScale={o.scale}
        specularConstant={o.spec}
        specularExponent={o.exp}
        lightingColor={o.light}
        result="spec"
      >
        {light}
      </feSpecularLighting>
      <feComposite in="SourceGraphic" in2="diffuse" operator="arithmetic" k1="1.08" result="lit" />
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="shine" />
      <feComposite in="lit" in2="shine" operator="arithmetic" k2="1" k3="0.6" result="all" />
      <feComposite in="all" in2="SourceAlpha" operator="in" />
    </filter>
  );
}

function carve(
  id: string,
  o: { shadow: string; shadowOpacity: number; lip: string; lipOpacity: number; dy?: number },
) {
  return (
    <filter id={id} x="-5%" y="-30%" width="110%" height="160%" colorInterpolationFilters="sRGB">
      <feComponentTransfer in="SourceAlpha" result="inv">
        <feFuncA type="table" tableValues="1 0" />
      </feComponentTransfer>
      <feOffset in="inv" dy={o.dy ?? 1.3} result="off" />
      <feGaussianBlur in="off" stdDeviation="0.8" result="offBlur" />
      <feFlood floodColor={o.shadow} floodOpacity={o.shadowOpacity} />
      <feComposite in2="offBlur" operator="in" />
      <feComposite in2="SourceAlpha" operator="in" result="inner" />
      <feOffset in="SourceAlpha" dy="1.1" result="low" />
      <feFlood floodColor={o.lip} floodOpacity={o.lipOpacity} />
      <feComposite in2="low" operator="in" />
      <feComposite in2="SourceAlpha" operator="out" result="lip" />
      <feMerge>
        <feMergeNode in="lip" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="inner" />
      </feMerge>
    </filter>
  );
}

function burn(id: string, ember: boolean) {
  return (
    <filter id={id} x="-8%" y="-40%" width="116%" height="180%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceAlpha" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="rough" />
      <feMorphology in="rough" operator="dilate" radius="0.7" result="wide" />
      <feGaussianBlur in="wide" stdDeviation="2" result="halo" />
      <feFlood floodColor="#1f0c03" floodOpacity="0.75" />
      <feComposite in2="halo" operator="in" result="scorch" />
      <feFlood floodColor="#0d0502" />
      <feComposite in2="rough" operator="in" result="char" />
      <feOffset in="rough" dy="-0.9" result="up" />
      <feComposite in="rough" in2="up" operator="out" result="lower" />
      <feFlood floodColor="#6b4a32" floodOpacity="0.55" />
      <feComposite in2="lower" operator="in" result="ash" />
      {ember ? (
        <>
          <feMorphology in="rough" operator="erode" radius="0.55" result="core" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06 0.3" numOctaves="2" seed="11" result="heat" />
          <feColorMatrix
            in="heat"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 0.5  0 0 0 0 0.16  0 0 0 2.2 -0.55"
            result="fire"
          />
          <feComposite in="fire" in2="core" operator="in" result="embers" />
          <feGaussianBlur in="embers" stdDeviation="2.6" result="emberGlow" />
          <feMerge>
            <feMergeNode in="scorch" />
            <feMergeNode in="char" />
            <feMergeNode in="ash" />
            <feMergeNode in="emberGlow" />
            <feMergeNode in="embers" />
          </feMerge>
        </>
      ) : (
        <feMerge>
          <feMergeNode in="scorch" />
          <feMergeNode in="char" />
          <feMergeNode in="ash" />
        </feMerge>
      )}
    </filter>
  );
}
