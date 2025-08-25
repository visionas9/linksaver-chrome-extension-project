let allLinks = [];

const tabBtn = document.getElementById("tab-btn");
const deleteBtn = document.getElementById("delete-btn");
const ulEl = document.getElementById("ul-el");
const linksFromLocalStorage = JSON.parse(localStorage.getItem("allLinks"));

if (linksFromLocalStorage) {
  allLinks = linksFromLocalStorage;
  render(allLinks);
}

tabBtn.addEventListener("click", function () {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    allLinks.push(tabs[0].url);
    localStorage.setItem("allLinks", JSON.stringify(allLinks));
    render(allLinks);
  });
});

function render(links) {
  listLinks = "";
  for (i = 0; i < links.length; i++) {
    listLinks += ` 
    <li><a target="_blank" href="${links[i]}">
    ${links[i]}
    </a>
    </li> `;
  }
  ulEl.innerHTML = listLinks;
}

deleteBtn.addEventListener("dblclick", function () {
  localStorage.clear();
  allLinks = [];
  render(allLinks);
});
