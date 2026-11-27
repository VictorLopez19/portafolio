import "./LogoBuild.scss"
import React from 'react'

/**
 * @description Logo "V" dibujado con SVG. Al recibir `run`, se construye solo:
 * primero se trazan los contornos, luego aparecen los cristales y por último los circuitos.
 */
function LogoBuild({ run = false, className = "" }) {
    const runClass = run ? `logo-build-run` : ``

    return (
        <svg className={`logo-build ${runClass} ${className}`}
             viewBox="70 65 888 888"
             xmlns="http://www.w3.org/2000/svg"
             role="img"
             aria-label="Logo">
            <defs>
                <linearGradient id="lb-g1" gradientUnits="userSpaceOnUse" x1="248" y1="221" x2="406" y2="487"><stop offset="0" stop-color="#6552d8"/><stop offset=".45" stop-color="#2e2282"/><stop offset="1" stop-color="#130f3d"/></linearGradient><linearGradient id="lb-b1" gradientUnits="userSpaceOnUse" x1="248" y1="221" x2="319" y2="341"><stop offset="0" stop-color="#c3ccff" stop-opacity=".95"/><stop offset="1" stop-color="#7b6cf2" stop-opacity="0"/></linearGradient><linearGradient id="lb-g3" gradientUnits="userSpaceOnUse" x1="435" y1="537" x2="771" y2="375"><stop offset="0" stop-color="#6552d8"/><stop offset=".45" stop-color="#2e2282"/><stop offset="1" stop-color="#130f3d"/></linearGradient><linearGradient id="lb-b3" gradientUnits="userSpaceOnUse" x1="435" y1="537" x2="586" y2="464"><stop offset="0" stop-color="#c3ccff" stop-opacity=".95"/><stop offset="1" stop-color="#7b6cf2" stop-opacity="0"/></linearGradient><linearGradient id="lb-g4" gradientUnits="userSpaceOnUse" x1="557" y1="587" x2="524" y2="736"><stop offset="0" stop-color="#6552d8"/><stop offset=".45" stop-color="#2e2282"/><stop offset="1" stop-color="#130f3d"/></linearGradient><linearGradient id="lb-b4" gradientUnits="userSpaceOnUse" x1="557" y1="587" x2="542" y2="654"><stop offset="0" stop-color="#c3ccff" stop-opacity=".95"/><stop offset="1" stop-color="#7b6cf2" stop-opacity="0"/></linearGradient><linearGradient id="lb-g2" gradientUnits="userSpaceOnUse" x1="787" y1="221" x2="738" y2="287"><stop offset="0" stop-color="#6552d8"/><stop offset=".45" stop-color="#2e2282"/><stop offset="1" stop-color="#130f3d"/></linearGradient><linearGradient id="lb-b2" gradientUnits="userSpaceOnUse" x1="787" y1="221" x2="765" y2="251"><stop offset="0" stop-color="#c3ccff" stop-opacity=".95"/><stop offset="1" stop-color="#7b6cf2" stop-opacity="0"/></linearGradient><radialGradient id="lb-halo" cx="514" cy="509" r="470" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3b2fb0" stop-opacity=".55"/><stop offset=".5" stop-color="#1a7fc4" stop-opacity=".18"/><stop offset="1" stop-color="#050818" stop-opacity="0"/></radialGradient><filter id="lb-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="lb-soft"><feGaussianBlur stdDeviation="1.6"/></filter>
                <clipPath id="lb-c1"><path d="M133.9 198.5 L362.2 244.3 L465.6 433.7 L353.4 553.4 Z"/></clipPath>
                <clipPath id="lb-c3"><path d="M319.2 662.4 L550.5 410.9 L813.2 320.5 L746.5 421.7 Z"/></clipPath>
                <clipPath id="lb-c4"><path d="M417.6 665.6 L697.2 507.9 L505.4 816.0 Z"/></clipPath>
                <clipPath id="lb-c2"><path d="M615.9 328.5 L680.6 245.4 L892.5 196.0 L858.3 249.4 Z"/></clipPath>
            </defs>

            <circle className={`logo-build-halo`} cx="514" cy="509" r="470" fill="url(#lb-halo)"/>

            <g className={`logo-build-shard logo-build-shard-1`}>
                <path className={`logo-build-fill`} d="M133.9 198.5 L362.2 244.3 L465.6 433.7 L353.4 553.4 Z" fill="url(#lb-g1)"/>
                <path className={`logo-build-bevel`} d="M133.9 198.5 L362.2 244.3 L350.8 282.8 L200.2 252.6 Z" fill="url(#lb-b1)"/>
                <path className={`logo-build-spec`} d="M171.4 213.2 L334.4 246.0" filter="url(#lb-soft)"/>
                <g clipPath="url(#lb-c1)">
                    <path className={`logo-build-circuit`} d="M198 236 L292 266 L324 322 L318 392 L316 426" pathLength="1"/>
                    <path className={`logo-build-circuit`} d="M232 254 L296 294 L351 346" pathLength="1"/>
                    <path className={`logo-build-circuit`} d="M300 266 L370 320" pathLength="1"/>
                    <path className={`logo-build-circuit`} d="M392 336 L352 384" pathLength="1"/>
                    <circle className={`logo-build-node`} cx="316" cy="428" r="8"/>
                    <circle className={`logo-build-node`} cx="351" cy="347" r="8"/>
                    <circle className={`logo-build-node`} cx="370" cy="320" r="8"/>
                    <circle className={`logo-build-node`} cx="352" cy="384" r="8"/>
                </g>
                <path className={`logo-build-outline`} d="M103.0 177.0 L372.0 231.0 L484.0 436.0 L351.0 578.0 Z" pathLength="1" filter="url(#lb-glow)"/>
            </g>
            <g className={`logo-build-shard logo-build-shard-3`}>
                <path className={`logo-build-fill`} d="M319.2 662.4 L550.5 410.9 L813.2 320.5 L746.5 421.7 Z" fill="url(#lb-g3)"/>
                <path className={`logo-build-bevel`} d="M319.2 662.4 L550.5 410.9 L569.8 425.6 L417.1 591.5 Z" fill="url(#lb-b3)"/>
                <path className={`logo-build-spec`} d="M362.5 621.6 L527.8 441.9" filter="url(#lb-soft)"/>
                <g clipPath="url(#lb-c3)">
                    <path className={`logo-build-circuit`} d="M300 640 L420 540 L520 470 L563 432" pathLength="1"/>
                    <path className={`logo-build-circuit`} d="M500 506 L628 452 L704 420 L770 366" pathLength="1"/>
                    <path className={`logo-build-circuit`} d="M610 520 L690 478" pathLength="1"/>
                    <circle className={`logo-build-node`} cx="563" cy="430" r="8"/>
                    <circle className={`logo-build-node`} cx="630" cy="449" r="8"/>
                    <circle className={`logo-build-node`} cx="520" cy="468" r="8"/>
                    <circle className={`logo-build-node`} cx="690" cy="478" r="8"/>
                </g>
                <path className={`logo-build-outline`} d="M244.0 722.0 L542.0 398.0 L850.0 292.0 L757.0 433.0 Z" pathLength="1" filter="url(#lb-glow)"/>
            </g>
            <g className={`logo-build-shard logo-build-shard-4`}>
                <path className={`logo-build-fill`} d="M417.6 665.6 L697.2 507.9 L505.4 816.0 Z" fill="url(#lb-g4)"/>
                <path className={`logo-build-bevel`} d="M417.6 665.6 L697.2 507.9 L643.8 560.7 L459.3 664.8 Z" fill="url(#lb-b4)"/>
                <path className={`logo-build-spec`} d="M456.5 647.7 L656.3 535.0" filter="url(#lb-soft)"/>
                <g clipPath="url(#lb-c4)">
                    <path className={`logo-build-circuit`} d="M520 770 L520 650 L562 618 L600 602" pathLength="1"/>
                    <path className={`logo-build-circuit`} d="M486 820 L490 700 L530 670" pathLength="1"/>
                    <circle className={`logo-build-node`} cx="600" cy="600" r="8"/>
                    <circle className={`logo-build-node`} cx="530" cy="668" r="8"/>
                </g>
                <path className={`logo-build-outline`} d="M397.0 660.0 L741.0 466.0 L505.0 845.0 Z" pathLength="1" filter="url(#lb-glow)"/>
            </g>
            <g className={`logo-build-shard logo-build-shard-2`}>
                <path className={`logo-build-fill`} d="M615.9 328.5 L680.6 245.4 L892.5 196.0 L858.3 249.4 Z" fill="url(#lb-g2)"/>
                <path className={`logo-build-bevel`} d="M680.6 245.4 L892.5 196.0 L848.0 216.0 L708.2 248.6 Z" fill="url(#lb-b2)"/>
                <path className={`logo-build-spec`} d="M709.4 240.4 L860.7 205.1" filter="url(#lb-soft)"/>
                <g clipPath="url(#lb-c2)">
                    <path className={`logo-build-circuit`} d="M690 272 L742 252 L768 276" pathLength="1"/>
                    <path className={`logo-build-circuit`} d="M640 306 L662 292 L702 276" pathLength="1"/>
                    <circle className={`logo-build-node`} cx="768" cy="275" r="8"/>
                    <circle className={`logo-build-node`} cx="662" cy="292" r="8"/>
                </g>
                <path className={`logo-build-outline`} d="M574.0 358.0 L672.0 232.0 L925.0 173.0 L868.0 262.0 Z" pathLength="1" filter="url(#lb-glow)"/>
            </g>
        </svg>
    )
}

export default LogoBuild
