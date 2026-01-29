"use strict";

/*
   New Perspectives on HTML5, CSS3 and JavaScript 6th Edition
   Tutorial 12
   Case Problem 2

   Author: 
   Date:   

   Filename: sub_cart.js


   Functions List:
   setupCart() 
      Sets up the event handlers for the Add to Order buttons on the web page.
      
   addItem(e)
      Adds the food item associated with the Add to Order button to the shopping
      cart, keeping track of the number of items of each product ordered by 
      the customer.

*/

window.onload = setupCart();


function setupCart() {
	//Find all the addButtons and add a click event listener
	var addButtons = document.querySelectorAll('.addButton');
	addButtons.forEach(button => {
		button.addEventListener('click', function(event) {
			addItem(event);
		});
	});
	
}

function addItem(e) {
	
	//get the food item
	var foodItem = e.target.nextElementSibling;
	
	//get the id
	var foodId = foodItem.id;
	
	//clone the item to put in the cart
	var foodDescription = foodItem.cloneNode(true);
	
	//get the cart box
	var cartBox =  document.getElementById('cart');
	
	//duplicate order flag
	var duplicateOrder = false;
	
	// get the cart box child nodes. we will check each for the food item
    var cartItems = cartBox.childNodes;	
    for (let i = 0; i < cartItems.length; i++) {
        var cartItem = cartItems[i];
		
        if (cartItem.id === foodId) {
            //if we find the food id it is already in the cart. increment the order counter.
			var counter = cartItem.firstChild;
			counter.textContent = parseInt(counter.textContent) + 1;
            duplicateOrder = true;
            break;
        }
    }

    // If the food item is not in the cart, create a new entry
    if (!duplicateOrder) {
		var orderCount = document.createElement("span");
        orderCount.textContent="1";
		foodDescription.insertBefore(orderCount, foodDescription.firstChild);
		cartBox.appendChild(foodDescription);
    }
	
	
	
	
}