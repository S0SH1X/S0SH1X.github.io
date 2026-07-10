const links = document.querySelectorAll(".sidebar a");
const tabs = document.querySelectorAll(".tabbar .tab");
const sections = ["about", "skills", "projects", "contact"].map((id) =>
    document.getElementById(id),
);

const setActive = (idx) => {
    links.forEach((l, i) => l.classList.toggle("active", i === idx));
    tabs.forEach((t, i) => t.classList.toggle("current", i === idx));
};

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const idx = sections.indexOf(entry.target);
                if (idx !== -1) setActive(idx);
            }
        });
    },
    { rootMargin: "-40% 0px -50% 0px" },
);

sections.forEach((s) => s && observer.observe(s));
