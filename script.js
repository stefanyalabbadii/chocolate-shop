$(document).ready(function () {
    let chocs = [
        {
          chocName: "Plain Milk",
          description: "Smooth milk chocolate",
          calories: 90,
          ingredients: "Cocoa butter, Milk, Cream",
          img: "plain_milk.jpg",
        },
        {
          chocName: "Plain Dark",
          description: "Dark chocolate",
          calories: 90,
          ingredients: "Cocoa butter, Milk, Cream",
          img: "plain_dark.jpg",
        },
        {
          chocName: "Bailey's Cup",
          description: "Dark chocolate with Bailey's Cream Filling",
          calories: 100,
          ingredients: "Cocoa butter, Milk, Cream, baileys",
          img: "baileys_cup.jpg",
        },
        {
          chocName: "Cappuccino Cup",
          description: "Dark chocolatewith Cappuccino style cream filling",
          calories: 120,
          ingredients: "Cocoa butter, Milk, Cream, Cappuccino fondant",
          img: "cappuccino_cup.jpg",
        },
        {
          chocName: "Nutter Butter",
          description: "Dark chocolate with peanut butter",
          calories: 190,
          ingredients: "Cocoa butter, Milk, Cream, peanut butter",
          img: "nutter_butter.jpg",
        },
        {
          chocName: "Orange Fondant",
          description: "Dark chocolate folded with orange fondant",
          calories: 90,
          ingredients: "Cocoa butter, Milk, Cream, orange peel, orange fondant",
          img: "orange_fondant.jpg",
        },
        {
          chocName: "Pistachio Cup",
          description: "Dark chocolate with nuggets of pistachio",
          calories: 90,
          ingredients: "Cocoa butter, Milk, Cream, chunks of pistachio nut",
          img: "pistachio_diamond.jpg",
        },
        {
          chocName: "Rum Barrel",
          description: "Dark chocolate with a decadent rum filling",
          calories: 90,
          ingredients: "Cocoa butter, Milk, Cream, rum paste and rum flavourings",
          img: "rum_barrel.jpg",
        },
        {
          chocName: "Toffee Crunch",
          description: "Dark chocolate with brittle toffee candy",
          calories: 90,
          ingredients: "Cocoa butter, Milk, Cream, toffee",
          img: "toffee_crunch.jpg",
        },
        {
          chocName: "Plain Supreme",
          description: "Dark chocolate with slivers of milk chocolate",
          calories: 90,
          ingredients: "Cocoa butter, Milk, Cream",
          img: "plain_hybrid.jpg",
        },
      ];


    
      const chocolateContainer = $('#chocolates');

      function renderChocolates() {
          chocs.forEach((choc, index) => {
              const card = $('<div>').addClass('chocolate-card');
              const image = $('<img>').attr('src', choc.img).addClass('chocolate-image');
              const name = $('<p>').text(choc.chocName);
  
              card.append(image).append(name);
              chocolateContainer.append(card);
          });
      }
  
      $('body').on('click', '#freeSampleBtn', function () {
          const randomIndex = Math.floor(Math.random() * chocs.length);
          const selectedCard = $('.chocolate-card').eq(randomIndex);
          selectedCard.css('background-color', 'yellow');
          const randomCode = Math.floor(Math.random() * 50) + 1;
          alert(`Your random code is: ${randomCode}. Give this to the cashier to receive your free sample!`);
      });
  
      $('body').on('click', '#caloriesBtn', function () {
          $('.chocolate-card').each(function (index) {
              const choc = chocs[index];
              const details = `Calories: ${choc.calories}, Ingredients: ${choc.ingredients}`;
              if ($(this).find('.chocolate-details').length === 0) {
                  $(this).append($('<p>').text(details).addClass('chocolate-details'));
              } else {
                  $(this).find('.chocolate-details').remove();
              }
          });
      });
  
      renderChocolates();
  });
 
  