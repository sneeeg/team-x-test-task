const categories = [
  { id: "all", title: "All" },
  { id: "marketing", title: "Marketing" },
  { id: "management", title: "Management" },
  { id: "hr", title: "HR & Recruiting" },
  { id: "design", title: "Design" },
  { id: "development", title: "Development" },
];

const courses = [
  {
    title: "The Ultimate Google Ads Training Course",
    category: "marketing",
    price: 100,
    author: "Jerome Bell",
    image: "assets/images/course-01.jpg",
  },
  {
    title: "Product Management Fundamentals",
    category: "management",
    price: 480,
    author: "Marvin McKinney",
    image: "assets/images/course-02.jpg",
  },
  {
    title: "HR Management and Analytics",
    category: "hr",
    price: 200,
    author: "Leslie Alexander Li",
    image: "assets/images/course-03.jpg",
  },
  {
    title: "Brand Management & PR Communications",
    category: "marketing",
    price: 530,
    author: "Kristin Watson",
    image: "assets/images/course-04.jpg",
  },
  {
    title: "Graphic Design Basic",
    category: "design",
    price: 500,
    author: "Guy Hawkins",
    image: "assets/images/course-05.jpg",
  },
  {
    title: "Business Development Management",
    category: "management",
    price: 400,
    author: "Dianne Russell",
    image: "assets/images/course-06.jpg",
  },
  {
    title: "Highload Software Architecture",
    category: "development",
    price: 600,
    author: "Brooklyn Simmons",
    image: "assets/images/course-07.jpg",
  },
  {
    title: "Human Resources - Selection and Recruitment",
    category: "hr",
    price: 150,
    author: "Kathryn Murphy",
    image: "assets/images/course-08.jpg",
  },
  {
    title: "User Experience. Human-centered Design",
    category: "design",
    price: 240,
    author: "Cody Fisher",
    image: "assets/images/course-09.jpg",
  },
  {
    title: "Digital Marketing Strategy",
    category: "marketing",
    price: 320,
    author: "Robert Fox",
    image: "assets/images/course-01.jpg",
  },
  {
    title: "Recruiting Funnel Optimization",
    category: "hr",
    price: 180,
    author: "Annette Black",
    image: "assets/images/course-03.jpg",
  },
  {
    title: "Frontend Development Basics",
    category: "development",
    price: 450,
    author: "Albert Flores",
    image: "assets/images/course-07.jpg",
  },
  {
    title: "Team Leadership for Managers",
    category: "management",
    price: 390,
    author: "Theresa Webb",
    image: "assets/images/course-02.jpg",
  },
  {
    title: "Content Marketing Essentials",
    category: "marketing",
    price: 270,
    author: "Jane Cooper",
    image: "assets/images/course-04.jpg",
  },
  {
    title: "Employer Brand and Culture",
    category: "hr",
    price: 210,
    author: "Darrell Steward",
    image: "assets/images/course-08.jpg",
  },
  {
    title: "Backend Development with APIs",
    category: "development",
    price: 520,
    author: "Devon Lane",
    image: "assets/images/course-07.jpg",
  },
  {
    title: "Interviewing and Hiring Skills",
    category: "hr",
    price: 170,
    author: "Arlene McCoy",
    image: "assets/images/course-03.jpg",
  },
];

const state = {
  activeCategory: "all",
  query: "",
  visibleCount: 9,
};

const filtersNode = document.querySelector("[data-filters]");
const coursesNode = document.querySelector("[data-courses]");
const searchNode = document.querySelector("[data-search]");
const emptyNode = document.querySelector("[data-empty]");
const loadMoreNode = document.querySelector("[data-load-more]");

const categoryTitles = categories.reduce((acc, category) => {
  acc[category.id] = category.title;
  return acc;
}, {});

function getCategoryCount(categoryId) {
  if (categoryId === "all") {
    return courses.length;
  }

  return courses.filter((course) => course.category === categoryId).length;
}

function createFilter(category) {
  const button = document.createElement("button");
  button.className = "courses__filter";
  button.type = "button";
  button.dataset.category = category.id;
  button.innerHTML = `${category.title} <sup>${getCategoryCount(category.id)}</sup>`;
  button.addEventListener("click", () => {
    state.activeCategory = category.id;
    state.visibleCount = 9;
    render();
  });

  return button;
}

function createCourseCard(course) {
  const card = document.createElement("article");
  card.className = "courses__card";

  card.innerHTML = `
    <img class="courses__image" src="${course.image}" alt="" loading="lazy">
    <div class="courses__body">
      <span class="courses__tag courses__tag--${course.category}">${categoryTitles[course.category]}</span>
      <h2 class="courses__name">${course.title}</h2>
      <p class="courses__meta">
        <span class="courses__price">$${course.price}</span>
        <span class="courses__divider">|</span> by ${course.author}
      </p>
    </div>
  `;

  return card;
}

function getFilteredCourses() {
  const normalizedQuery = state.query.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesCategory = state.activeCategory === "all" || course.category === state.activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });
}

function renderFilters() {
  const filterButtons = filtersNode.querySelectorAll(".courses__filter");

  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === state.activeCategory;
    button.classList.toggle("courses__filter--active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderCourses() {
  const filteredCourses = getFilteredCourses();
  const visibleCourses = filteredCourses.slice(0, state.visibleCount);

  coursesNode.replaceChildren(...visibleCourses.map(createCourseCard));
  emptyNode.hidden = filteredCourses.length > 0;
  loadMoreNode.hidden = filteredCourses.length <= state.visibleCount;
}

function render() {
  renderFilters();
  renderCourses();
}

filtersNode.replaceChildren(...categories.map(createFilter));

searchNode.addEventListener("input", (event) => {
  state.query = event.target.value;
  state.visibleCount = 9;
  renderCourses();
});

loadMoreNode.addEventListener("click", () => {
  state.visibleCount += 4;
  renderCourses();
});

render();
