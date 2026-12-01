// Bidly - JavaScript 02
// Materi: JavaScript Syntax dan JavaScript Output.
// Seluruh kode proyek ditempatkan di file eksternal ini.

function toggleAdminForm() {
  var form = document.getElementById("new-auction-form");
  var button = document.getElementById("toggle-admin-form");

  if (form.style.display === "none") {
    form.style.display = "block";
    button.innerHTML = "Hide Form";
    button.setAttribute("aria-expanded", "true");
  } else {
    form.style.display = "none";
    button.innerHTML = "Show Form";
    button.setAttribute("aria-expanded", "false");
  }
}


// Validasi form New Auction menggunakan pemeriksaan input sederhana.
var newAuctionForm = document.getElementById("new-auction-form");
var newAuctionFeedback = document.getElementById("new-auction-feedback");

if (newAuctionForm && newAuctionFeedback) {
  newAuctionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    var productName = document.getElementById("new-product-name").value.trim();
    var productDescription = document.getElementById("new-description").value.trim();
    var startingPrice = document.getElementById("new-starting-price").value;

    if (productName === "" || productDescription === "" || startingPrice === "" || Number(startingPrice) <= 0) {
      newAuctionFeedback.className = "alert alert-danger bidly-alert";
      newAuctionFeedback.innerHTML = "Please complete Product Name, Description, and a Starting Price greater than Rp0.";
      newAuctionFeedback.style.display = "block";
    } else {
      newAuctionFeedback.className = "alert alert-success bidly-alert";
      newAuctionFeedback.innerHTML = "Validation successful. The auction details are complete.";
      newAuctionFeedback.style.display = "block";
    }
  });
}

// Validasi bid. Minimum bid = highest bid + increment.
// Notifikasi ditampilkan langsung di dalam modal, tanpa alert browser.
function placeBid(button) {
  var input = document.getElementById(button.getAttribute("data-input"));
  var feedback = document.getElementById(button.getAttribute("data-feedback"));
  var amount = Number(input.value);
  var highestBid = Number(button.getAttribute("data-min-bid"));
  var increment = Number(button.getAttribute("data-increment"));
  var minimumBid = highestBid + increment;

  if (input.value === "" || amount < minimumBid) {
    feedback.className = "alert alert-danger bid-feedback";
    feedback.innerHTML = "Bid ditolak. Minimum bid berikutnya adalah Rp" + minimumBid.toLocaleString("id-ID") + ".";
    feedback.style.display = "block";
  } else {
    feedback.className = "alert alert-success bid-feedback";
    feedback.innerHTML = "Bid memenuhi batas minimum: Rp" + amount.toLocaleString("id-ID") + ".";
    feedback.style.display = "block";
  }
}

function printAuctionReport() {
  window.print();
}

// Pagination Current Auctions: dua halaman dengan tiga produk per halaman.
var catalogCards = document.querySelectorAll("#auctions .row > [data-catalog-page]");
var catalogPagination = document.getElementById("auction-catalog-pagination");
var currentCatalogPage = 1;
var totalCatalogPages = 2;

function showCatalogPage(page) {
  if (page < 1 || page > totalCatalogPages) {
    return;
  }

  currentCatalogPage = page;
  for (var catalogIndex = 0; catalogIndex < catalogCards.length; catalogIndex++) {
    catalogCards[catalogIndex].style.display =
      Number(catalogCards[catalogIndex].getAttribute("data-catalog-page")) === currentCatalogPage
        ? "block"
        : "none";
  }

  var catalogButtons = catalogPagination.getElementsByTagName("button");
  for (var catalogButtonIndex = 0; catalogButtonIndex < catalogButtons.length; catalogButtonIndex++) {
    var catalogItem = catalogButtons[catalogButtonIndex].parentElement;
    var catalogValue = catalogButtons[catalogButtonIndex].getAttribute("data-catalog-page");
    catalogItem.classList.remove("active");
    catalogItem.removeAttribute("aria-current");

    if (Number(catalogValue) === currentCatalogPage) {
      catalogItem.classList.add("active");
      catalogItem.setAttribute("aria-current", "page");
    }
  }

  var previousCatalogItem = document.getElementById("catalog-prev-item");
  var nextCatalogItem = document.getElementById("catalog-next-item");
  var previousCatalogButton = previousCatalogItem.getElementsByTagName("button")[0];
  var nextCatalogButton = nextCatalogItem.getElementsByTagName("button")[0];
  previousCatalogButton.disabled = currentCatalogPage === 1;
  nextCatalogButton.disabled = currentCatalogPage === totalCatalogPages;
  previousCatalogItem.className = currentCatalogPage === 1 ? "page-item disabled" : "page-item";
  nextCatalogItem.className = currentCatalogPage === totalCatalogPages ? "page-item disabled" : "page-item";

  var firstProduct = (currentCatalogPage - 1) * 3 + 1;
  var lastProduct = Math.min(currentCatalogPage * 3, catalogCards.length);
  document.getElementById("catalog-page-indicator").innerHTML =
    "Showing products " + firstProduct + "–" + lastProduct + " of " + catalogCards.length;
}

if (catalogPagination) {
  catalogPagination.addEventListener("click", function(event) {
    var clickedCatalogButton = event.target;
    if (clickedCatalogButton.tagName === "BUTTON") {
      var requestedCatalogPage = clickedCatalogButton.getAttribute("data-catalog-page");
      if (requestedCatalogPage === "prev") {
        showCatalogPage(currentCatalogPage - 1);
      } else if (requestedCatalogPage === "next") {
        showCatalogPage(currentCatalogPage + 1);
      } else {
        showCatalogPage(Number(requestedCatalogPage));
      }
    }
  });
  showCatalogPage(1);
}

// View Details membuka modal dan menampilkan detail produk yang dipilih.
var productDetailLinks = document.querySelectorAll('a[href^="#detail-auc-"]');
var detailModal = document.getElementById("auctionDetailModal");
var detailArticles = document.getElementsByClassName("product-detail");

function openAuctionDetail(targetId) {
  var selectedDetail = document.getElementById(targetId);
  if (!selectedDetail || !detailModal) {
    return;
  }

  for (var detailIndex = 0; detailIndex < detailArticles.length; detailIndex++) {
    detailArticles[detailIndex].classList.remove("active");
    detailArticles[detailIndex].style.display = "none";
  }

  selectedDetail.classList.add("active");
  selectedDetail.style.display = "block";

  document.getElementById("auctionDetailModalTitle").innerHTML =
    selectedDetail.getAttribute("data-product-title") || "Auction Details";

  $("#auctionDetailModal").modal("show");
}

for (var linkIndex = 0; linkIndex < productDetailLinks.length; linkIndex++) {
  productDetailLinks[linkIndex].addEventListener("click", function(event) {
    var targetId = this.getAttribute("href").substring(1);
    if (document.getElementById(targetId)) {
      event.preventDefault();
      openAuctionDetail(targetId);
    }
  });
}

// Mendukung tautan langsung seperti #detail-auc-004.
if (window.location.hash.indexOf("#detail-auc-") === 0) {
  openAuctionDetail(window.location.hash.substring(1));
}

var bidButtons = document.getElementsByClassName("place-bid");
for (var bidIndex = 0; bidIndex < bidButtons.length; bidIndex++) {
  bidButtons[bidIndex].addEventListener("click", function() {
    placeBid(this);
  });
}

var adminFormButton = document.getElementById("toggle-admin-form");
if (adminFormButton) {
  adminFormButton.addEventListener("click", toggleAdminForm);
}

var printButton = document.getElementById("print-report");
if (printButton) {
  printButton.addEventListener("click", printAuctionReport);
}

// document.write() tidak digunakan pada halaman utama karena dapat menimpa
// seluruh dokumen setelah halaman selesai dimuat. Metode ini hanya sesuai
// untuk percobaan/testing terpisah sebagaimana dijelaskan dalam modul.
