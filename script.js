document.addEventListener('DOMContentLoaded', function() {

  // 1. HAMBURGER MENU
  var hamburger = document.querySelector('.hamburger');
  var menu = document.querySelector('.nav-section');
  hamburger.addEventListener('click', function() {
    menu.classList.toggle('show');
  });

  // 2. MATH VARIABLES (Start at 0)
  var totalCount = 0;
  var totalPrice = 0;

  // Header elements to update
  var badge = document.getElementById('cart-count');
  var priceDisplay = document.getElementById('header-total');
  var checkoutBtn = document.getElementById('header-checkout-btn');

  // 3. PRODUCT LOGIC
  var items = document.querySelectorAll('.menu-item');

  items.forEach(function(item) {
    var addBtn = item.querySelector('.add-btn');
    var counterDiv = item.querySelector('.item-counter');
    var qtySpan = item.querySelector('.qty');
    var plusBtn = item.querySelector('.plus');
    var minusBtn = item.querySelector('.minus');

    // Only run if the item has an add button (not out of stock)
    if (addBtn) {
      // Get price like 350
      var priceText = item.querySelector('.price').textContent;
      var itemPrice = parseInt(priceText.replace(' kr', ''));

      // CLICK ADD
      addBtn.addEventListener('click', function() {
        addBtn.style.display = 'none';
        counterDiv.style.display = 'flex';
        
        totalCount = totalCount + 1;
        totalPrice = totalPrice + itemPrice;
        updateHeader();
      });

      // CLICK PLUS
      plusBtn.addEventListener('click', function() {
        var num = parseInt(qtySpan.textContent);
        qtySpan.textContent = num + 1;
        
        totalCount = totalCount + 1;
        totalPrice = totalPrice + itemPrice;
        updateHeader();
      });

      // CLICK MINUS
      minusBtn.addEventListener('click', function() {
        var num = parseInt(qtySpan.textContent);
        if (num > 1) {
          qtySpan.textContent = num - 1;
        } else {
          counterDiv.style.display = 'none';
          addBtn.style.display = 'inline-block';
        }
        
        totalCount = totalCount - 1;
        totalPrice = totalPrice - itemPrice;
        updateHeader();
      });
    }
  });

  // 4. UPDATE THE TOP RIGHT INFO
  function updateHeader() {
    badge.textContent = totalCount;
    priceDisplay.textContent = totalPrice;

    // Show button only if something is in the cart
    if (totalCount > 0) {
      checkoutBtn.style.display = 'block';
    } else {
      checkoutBtn.style.display = 'none';
    }
  }

  // 5. CHECKOUT BUTTON CLICK
  checkoutBtn.addEventListener('click', function() {
    alert("Proceeding to checkout. Total: " + totalPrice + " kr");
  });
});