/* ========================= */
/* Floating Particles */
/* ========================= */

const motes = document.getElementById("motes");

for (let i = 0; i < 7; i++) {

    const mote = document.createElement("div");

    mote.className = "mote";

    mote.style.left =
        Math.random() * 100 + "%";

    mote.style.animationDuration =
        (9 + Math.random() * 10) + "s";

    mote.style.animationDelay =
        Math.random() * 12 + "s";

    mote.style.setProperty(
        "--drift-x",
        (Math.random() * 60 - 30) + "px"
    );

    motes.appendChild(mote);

}


/* ========================= */
/* Cipher Wheel */
/* ========================= */

const cx = 170;

const cy = 170;

const outerR = 134;

const innerR = 102;

const tickR1 = 150;

const tickR2 = 142;

const svgNS =
    "http://www.w3.org/2000/svg";

const letters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const step =
    360 / 26;


const outerGroup =
    document.getElementById(
        "outer-ring"
    );

const innerGroup =
    document.getElementById(
        "inner-ring"
    );

const tickGroup =
    document.getElementById(
        "ticks"
    );

const discSvg =
    document.getElementById(
        "disc-svg"
    );


/* ========================= */
/* Polar Coordinates */
/* ========================= */

function polar(
    radius,
    angle
) {

    const radians =
        angle *
        Math.PI /
        180;

    return {

        x:
            cx +
            radius *
            Math.sin(radians),

        y:
            cy -
            radius *
            Math.cos(radians)

    };

}


/* ========================= */
/* Create Alphabet */
/* ========================= */

letters.forEach(
    function(letter, index) {

        const angle =
            index * step;


        /* Tick */

        const tick =
            document.createElementNS(
                svgNS,
                "line"
            );

        const p1 =
            polar(
                tickR1,
                angle
            );

        const p2 =
            polar(
                tickR2,
                angle
            );


        tick.setAttribute(
            "x1",
            p1.x
        );

        tick.setAttribute(
            "y1",
            p1.y
        );

        tick.setAttribute(
            "x2",
            p2.x
        );

        tick.setAttribute(
            "y2",
            p2.y
        );

        tick.setAttribute(
            "class",
            "tick"
        );

        tickGroup.appendChild(
            tick
        );


        /* Outer Letter */

        const outerPosition =
            polar(
                outerR,
                angle
            );

        const outerText =
            document.createElementNS(
                svgNS,
                "text"
            );


        outerText.setAttribute(
            "x",
            outerPosition.x
        );

        outerText.setAttribute(
            "y",
            outerPosition.y
        );

        outerText.setAttribute(
            "class",
            "outer-letter"
        );

        outerText.textContent =
            letter;

        outerGroup.appendChild(
            outerText
        );


        /* Inner Letter */

        const innerPosition =
            polar(
                innerR,
                angle
            );

        const innerText =
            document.createElementNS(
                svgNS,
                "text"
            );


        innerText.setAttribute(
            "x",
            innerPosition.x
        );

        innerText.setAttribute(
            "y",
            innerPosition.y
        );

        innerText.setAttribute(
            "class",
            "inner-letter"
        );

        innerText.textContent =
            letter;

        innerGroup.appendChild(
            innerText
        );

    }
);


/* ========================= */
/* Shift Variables */
/* ========================= */

const shiftSlider =
    document.getElementById(
        "shift"
    );

const shiftNumber =
    document.getElementById(
        "shift-number"
    );

const mappingPill =
    document.getElementById(
        "mapping-pill"
    );


let shiftValue = 3;


/* ========================= */
/* Rotate Wheel */
/* ========================= */

function applyRotation(
    rotation,
    animate = true
) {

    if (!animate) {

        innerGroup.classList.add(
            "no-transition"
        );

    }

    else {

        innerGroup.classList.remove(
            "no-transition"
        );

    }


    innerGroup.style.transform =
        `rotate(${rotation}deg)`;

}


/* ========================= */
/* Update Caption */
/* ========================= */

function updateMapping(
    shift
) {

    const index =
        ((Math.round(shift) % 26) + 26) % 26;

    mappingPill.textContent =
        letters[index];

}


/* ========================= */
/* Set Shift */
/* ========================= */

function setShift(
    newShift,
    animate = true
) {

    shiftValue =
        Math.max(
            0,
            Math.min(
                25,
                Math.round(newShift)
            )
        );


    shiftSlider.value =
        shiftValue;


    shiftNumber.value =
        shiftValue;


    discSvg.setAttribute(
        "aria-valuenow",
        shiftValue
    );


    updateMapping(
        shiftValue
    );


    applyRotation(
        -shiftValue * step,
        animate
    );

}


/* ========================= */
/* Slider */
/* ========================= */

shiftSlider.addEventListener(
    "input",
    function() {

        setShift(
            Number(
                shiftSlider.value
            )
        );

    }
);


/* ========================= */
/* Number Input */
/* ========================= */

shiftNumber.addEventListener(
    "change",
    function() {

        let value =
            Number(
                shiftNumber.value
            );


        if (
            isNaN(value)
        ) {

            value = 0;

        }


        setShift(
            value
        );

    }
);


/* ========================= */
/* Drag Wheel */
/* ========================= */

let dragging = false;

let dragStartAngle = 0;

let dragStartRotation = 0;

let liveRotation =
    -shiftValue * step;


function angleFromEvent(
    event
) {

    const rect =
        discSvg.getBoundingClientRect();


    const centerX =
        rect.left +
        rect.width / 2;


    const centerY =
        rect.top +
        rect.height / 2;


    const dx =
        event.clientX -
        centerX;


    const dy =
        event.clientY -
        centerY;


    return Math.atan2(
        dx,
        -dy
    ) *
    180 /
    Math.PI;

}


discSvg.addEventListener(
    "pointerdown",
    function(event) {

        dragging = true;

        discSvg.classList.add(
            "dragging"
        );


        discSvg.setPointerCapture(
            event.pointerId
        );


        dragStartAngle =
            angleFromEvent(
                event
            );


        dragStartRotation =
            liveRotation;


        applyRotation(
            liveRotation,
            false
        );

    }
);


discSvg.addEventListener(
    "pointermove",
    function(event) {

        if (!dragging) {

            return;

        }


        const currentAngle =
            angleFromEvent(
                event
            );


        const delta =
            currentAngle -
            dragStartAngle;


        liveRotation =
            dragStartRotation +
            delta;


        applyRotation(
            liveRotation,
            false
        );


        let liveShift =
            (
                -liveRotation /
                step
            ) % 26;


        if (liveShift < 0) {

            liveShift += 26;

        }


        shiftSlider.value =
            Math.round(
                liveShift
            );


        shiftNumber.value =
            Math.round(
                liveShift
            );


        updateMapping(
            liveShift
        );

    }
);


function stopDragging() {

    if (!dragging) {

        return;

    }


    dragging = false;


    discSvg.classList.remove(
        "dragging"
    );


    let snappedShift =
        Math.round(
            (
                -liveRotation /
                step
            ) % 26
        );


    if (snappedShift < 0) {

        snappedShift += 26;

    }


    setShift(
        snappedShift
    );


    liveRotation =
        -snappedShift *
        step;

}


discSvg.addEventListener(
    "pointerup",
    stopDragging
);


discSvg.addEventListener(
    "pointercancel",
    stopDragging
);


/* ========================= */
/* Keyboard Wheel */
/* ========================= */

discSvg.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key ===
            "ArrowRight" ||
            event.key ===
            "ArrowUp"
        ) {

            event.preventDefault();

            setShift(
                shiftValue + 1
            );

        }


        if (
            event.key ===
            "ArrowLeft" ||
            event.key ===
            "ArrowDown"
        ) {

            event.preventDefault();

            setShift(
                shiftValue - 1
            );

        }

    }
);


/* ========================= */
/* Encrypt / Decrypt */
/* ========================= */

let mode =
    "encrypt";


const tabs =
    document.getElementById(
        "tabs"
    );


const encryptTab =
    document.getElementById(
        "tab-encrypt"
    );


const decryptTab =
    document.getElementById(
        "tab-decrypt"
    );


const runButton =
    document.getElementById(
        "run-btn"
    );


const runLabel =
    document.getElementById(
        "run-label"
    );


const messageInput =
    document.getElementById(
        "message"
    );


const result =
    document.getElementById(
        "result"
    );


const copyButton =
    document.getElementById(
        "copy-btn"
    );


const copyLabel =
    document.getElementById(
        "copy-label"
    );


/* ========================= */
/* Change Mode */
/* ========================= */

function setMode(
    newMode
) {

    mode =
        newMode;


    tabs.classList.toggle(
        "decrypt",
        mode === "decrypt"
    );


    encryptTab.classList.toggle(
        "active",
        mode === "encrypt"
    );


    decryptTab.classList.toggle(
        "active",
        mode === "decrypt"
    );


    runLabel.textContent =
        mode === "encrypt"
            ? "Seal the Message"
            : "Break the Seal";


    result.classList.add(
        "placeholder"
    );


    result.textContent =
        mode === "encrypt"
            ? "Your sealed message will appear here."
            : "Your revealed message will appear here.";

}


encryptTab.addEventListener(
    "click",
    function() {

        setMode(
            "encrypt"
        );

    }
);


decryptTab.addEventListener(
    "click",
    function() {

        setMode(
            "decrypt"
        );

    }
);


/* ========================= */
/* Caesar Cipher */
/* ========================= */

function caesarCipher(
    text,
    shift,
    encrypt
) {

    const actualShift =
        encrypt
            ? shift
            : -shift;


    return text.replace(
        /[a-zA-Z]/g,
        function(character) {

            const base =
                character <= "Z"
                    ? 65
                    : 97;


            return String.fromCharCode(

                (
                    character.charCodeAt(0) -
                    base +
                    actualShift +
                    26
                ) % 26 +
                base

            );

        }
    );

}


/* ========================= */
/* Process Message */
/* ========================= */

runButton.addEventListener(
    "click",
    function() {

        const message =
            messageInput.value;


        if (
            message.trim() === ""
        ) {

            messageInput.focus();

            return;

        }


        const output =
            caesarCipher(
                message,
                shiftValue,
                mode === "encrypt"
            );


        result.classList.remove(
            "placeholder"
        );


        result.textContent =
            output;

    }
);


/* ========================= */
/* Copy */
/* ========================= */

copyButton.addEventListener(
    "click",
    async function() {

        if (
            result.classList.contains(
                "placeholder"
            )
        ) {

            return;

        }


        try {

            await navigator.clipboard.writeText(
                result.textContent
            );


            copyLabel.textContent =
                "Copied";


            setTimeout(
                function() {

                    copyLabel.textContent =
                        "Copy";

                },
                1500
            );

        }

        catch (error) {

            console.error(
                "Copy failed:",
                error
            );

        }

    }
);


/* ========================= */
/* Initialize */
/* ========================= */

setShift(
    3,
    false
);