/* =====================================
   SALARY SIMULATOR
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("dr-salary-form");

    if (!form) return;


    /* =====================================
       SALARY DATA
       常勤：万円
       非常勤：円／時間
    ===================================== */

    const salaryData = {

        full: {

            director: {
                "5": 2400,
                "4": 1920,
                "3.5": 1750
            },

            experienced: {
                "5": 2000,
                "4": null,
                "3.5": null
            },

            learn: {
                "5": 1500,
                "4": null,
                "3.5": null
            }

        },

        part: {

            director: null,
            experienced: null,
            learn: null

        }

    };


    /* =====================================
       ELEMENTS
    ===================================== */

    const type =
        document.getElementById("dr-type");

    const employment =
        document.getElementById("dr-employment");

    const days =
        document.getElementById("dr-days");

    const daysField =
        document.getElementById("dr-days-field");

    const current =
        document.getElementById("dr-current");

    const currentLabel =
        document.getElementById("dr-current-label");

    const unit =
        document.getElementById("dr-unit");

    const result =
        document.getElementById("dr-result");

    const resultTitle =
        document.getElementById("dr-result-title");

    const resultAmount =
        document.getElementById("dr-result-amount");

    const resultDiff =
        document.getElementById("dr-result-diff");


    /* =====================================
       SWITCH FULL TIME / PART TIME
    ===================================== */

    function updateEmployment() {

        const isPartTime =
            employment.value === "part";

        daysField.hidden = isPartTime;

        days.disabled = isPartTime;

        currentLabel.textContent =
            isPartTime ? "現在の時給" : "現在の年収";

        unit.textContent =
            isPartTime ? "円" : "万円";

        current.placeholder =
            isPartTime ? "例：10000" : "例：1200";

        current.value = "";

        result.hidden = true;

    }


    employment.addEventListener(
        "change",
        updateEmployment
    );

    updateEmployment();


    /* RESET PREVIOUS RESULT */

    form.addEventListener("input", function () {

        result.hidden = true;

    });


    /* =====================================
       CALCULATE SALARY
    ===================================== */

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedType = type.value;

        const selectedEmployment = employment.value;

        const selectedDays = days.value;

        const currentSalary = current.valueAsNumber;

        const isPartTime =
            selectedEmployment === "part";


        let estimatedSalary;


        if (isPartTime) {

            estimatedSalary =
                salaryData.part[selectedType];

        } else {

            estimatedSalary =
                salaryData.full[selectedType][selectedDays];

        }


        const salaryUnit = isPartTime ? "円" : "万円";


        result.hidden = false;

        resultTitle.textContent =
            isPartTime ? "時給の目安" : "年収の目安";

        resultDiff.textContent = "";


        /* UNCONFIRMED SALARY */

        if (estimatedSalary == null) {

            resultAmount.textContent =
                "個別にご相談ください";

            resultDiff.textContent =
                "ご経験やご希望の勤務条件に合わせてご案内いたします。";

            return;

        }


        /* DISPLAY SALARY */

        resultAmount.textContent =
            estimatedSalary.toLocaleString("ja-JP")
            + salaryUnit
            + "～";


        /* COMPARE WITH CURRENT SALARY */

        if (Number.isFinite(currentSalary)) {

            const difference =
                estimatedSalary - currentSalary;

            const formattedDifference =
                Math.abs(difference).toLocaleString("ja-JP");

            const salaryLabel =
                isPartTime ? "時給" : "年収";


            if (difference > 0) {

                resultDiff.textContent =
                    "現在の" + salaryLabel
                    + "との差額（提示下限との比較）：＋"
                    + formattedDifference
                    + salaryUnit;

            } else if (difference < 0) {

                resultDiff.textContent =
                    "現在の" + salaryLabel
                    + "との差額（提示下限との比較）：−"
                    + formattedDifference
                    + salaryUnit;

            } else {

                resultDiff.textContent =
                    "現在の" + salaryLabel
                    + "と提示下限額は同額です。";

            }

        }

    });

});

/* =====================================
   FLOATING TABLE OF CONTENTS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle =
        document.getElementById("dr-menu-toggle");

    const menuModal =
        document.getElementById("dr-menu-modal");

    const menuClose =
        document.getElementById("dr-menu-close");

    const menuList =
        document.getElementById("dr-menu-list");

    const originalToc =
        document.querySelector(".dr-toc-list");


    if (
        !menuToggle ||
        !menuModal ||
        !menuClose ||
        !menuList ||
        !originalToc
    ) {
        return;
    }


    /* =====================================
       COPY EXISTING TABLE OF CONTENTS
    ===================================== */

    function updateMenu() {

        menuList.replaceChildren();

        const items =
            originalToc.querySelectorAll("li");

        items.forEach(function (item) {

            const copy = item.cloneNode(true);

            menuList.appendChild(copy);

        });

    }

    updateMenu();


    /* =====================================
       OPEN MENU
    ===================================== */

    menuToggle.addEventListener("click", function () {

         updateMenu();


        /* HIGHLIGHT CURRENT SECTION */

        const menuLinks =
            menuList.querySelectorAll('a[href^="#"]');

        let activeLink = null;

        let closestTop = -Infinity;

        const readingPosition =
            window.innerHeight * 0.3;


        menuLinks.forEach(function (link) {

            const id =
                link.getAttribute("href").slice(1);

            const section =
                document.getElementById(id);

            if (!section) return;

            const rect =
                section.getBoundingClientRect();

            if (
                rect.top <= readingPosition &&
                rect.bottom > readingPosition &&
                rect.top >= closestTop
            ) {

                closestTop = rect.top;

                activeLink = link;

            }

        });


        if (activeLink) {

            activeLink.classList.add("is-active");

            activeLink.setAttribute(
                "aria-current",
                "location"
            );

        }


        menuModal.showModal();

        menuModal.scrollTop = 0;

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        document.documentElement.classList.add(
            "dr-menu-open"
        );

        menuClose.focus({
            preventScroll: true
        });

    });


    /* =====================================
       CLOSE MENU
    ===================================== */

    function closeMenu() {

        if (menuModal.open) {

            menuModal.close();

        }

        document.documentElement.classList.remove(
            "dr-menu-open"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    menuClose.addEventListener("click", closeMenu);


    /* ESCAPE KEY / NATIVE CLOSE */

    menuModal.addEventListener("close", function () {

        document.documentElement.classList.remove(
            "dr-menu-open"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });


    /* =====================================
       CLICK OUTSIDE MENU
    ===================================== */

    menuModal.addEventListener("click", function (event) {

        if (event.target !== menuModal) return;

        const rect =
            menuModal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {
            closeMenu();
        }

    });


    /* =====================================
       NAVIGATE TO SECTION
    ===================================== */

    menuModal.addEventListener("click", function (event) {

        const link =
            event.target.closest('a[href^="#"]');

        if (!link) return;

        const targetId =
            link.getAttribute("href").slice(1);

        const target =
            document.getElementById(targetId);

        if (!target) return;

        event.preventDefault();

        closeMenu();


        const reducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;


        requestAnimationFrame(function () {

            target.scrollIntoView({

                behavior: reducedMotion
                    ? "instant"
                    : "smooth",

                block: "start"

            });


            if (!target.hasAttribute("tabindex")) {

                target.setAttribute("tabindex", "-1");

                target.addEventListener(
                    "blur",
                    function () {

                        target.removeAttribute("tabindex");

                    },
                    { once: true }
                );

            }

            target.focus({
                preventScroll: true
            });


            history.pushState(
                null,
                "",
                "#" + targetId
            );

        });

    });

});

const plot = document.getElementById('drLaserChart');
if (plot) {
    const rows = [
        [7194,6080,1506,2341],
        [9742,7634,2304,3402],
        [11140,7611,4049,6106],
        [11057,5794,4128,9432],
        [11062,5375,2898,13955],
        [11713,5160,2150,17613],
        [49704]
    ];
    const colors = ['dye','ruby','alex','pico'];
    const labels = ['色素','ルビー','アレキサンドライト','ピコ'];
    const fmt = n => n.toLocaleString('ja-JP');
    const info = document.getElementById('dr-breakdown');
    rows.forEach((values,i) => {
        const year = 2019+i;
        const total = values.reduce((a,b)=>a+b,0);
        const aggregate = values.length === 1;
        const description = year+'年　合計 '+fmt(total)+'件　'+(aggregate ? '機器別内訳なし' :
            values.map((n,k)=>labels[k]+' '+fmt(n)+'件').join(' ／ '));
        const bar = document.createElement('button');
        bar.type = 'button';
        bar.className = 'dr-year';
        bar.setAttribute('aria-label',description);
        bar.innerHTML = `<span class="dr-stack" style="height:${total/550}%">
            <b>${fmt(total)}</b>
            ${values.map((n,k)=>`<span class="dr-color-${aggregate?'total':colors[k]}" style="height:${100*n/total}%">${!aggregate && n>=3000 ? fmt(n):''}</span>`).join('')}
            </span><span class="dr-year-label">${year}</span>`;
        const select = () => {
            info.textContent = description;
            for (const child of plot.children) child.setAttribute('aria-pressed',String(child===bar));
        };
        for (const event of ['click','focus','mouseenter']) bar.addEventListener(event,select);
        plot.appendChild(bar);
        if (aggregate) select();
    });
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry])=>{
            if (entry.isIntersecting) {
                plot.classList.add('dr-in-view');
                observer.disconnect();
            }
        });
        observer.observe(plot);
    }
}

// Make each career path independently expandable, including deep links.
const paths = [...document.querySelectorAll('.dr-career-detail')];
const captions = ['専門性を磨く', '開業・分院長を目指す', '仕事と家庭を両立する'];
paths.forEach((path, i) => {
  const panel = document.createElement('details');
  panel.className = 'path-panel';
  const summary = document.createElement('summary');
  summary.innerHTML = '<i>0'+(i+1)+'</i> '+captions[i];
  path.before(panel);
  panel.append(summary, path);

});
function revealPath(hash) {
  const target = document.getElementById(hash.slice(1));
  const panel = target?.closest('.path-panel');
  if (!panel) return;
  paths.forEach(path => path.parentElement.open = path.parentElement === panel);
}
document.addEventListener('click', e => {
  const anchor = e.target.closest('a[href^="#"]');
  if (anchor) revealPath(anchor.hash);
}, true);
window.addEventListener('hashchange', () => revealPath(location.hash));
if (location.hash) {
  revealPath(location.hash);
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
// If a local photo is absent, try the same file on the clinic's GitHub preview.
document.querySelectorAll('img[src^="../images/"]').forEach(img => {
  function recover() {
    if (img.dataset.retried) { img.hidden = true; return; }
    img.dataset.retried = '1';
    img.src = 'https://puuccaanneekkoo.github.io/doctor-recruit/' + img.getAttribute('src').slice(3);
  }
  img.addEventListener('error', recover);
  if (img.complete && !img.naturalWidth) recover();
});
