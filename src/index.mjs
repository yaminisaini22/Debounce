import "./styles.css";
const input = document.getElementById("searchInput");
console.log(input);
const result = document.getElementById("searchedInput");
console.log(result);

const showSearchResult = (val) => {
  result.textContent = val;
};

const debounce = (fn, delay) => {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
};

const debouncedSearched = debounce(
  (event) => showSearchResult(event.target.value),
  2000
);
input.addEventListener("input", debouncedSearched);
