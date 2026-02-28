


$(document).ready(function(){
    $('.your-class').slick({
       infinite:true,
       dots:true,
       autoplay:false,
       autoplaySpeed:5000,
       arrows:true,
       prevArrow:'<div class="pre-arrows"><iconify-icon icon="mingcute:left-line" width="2.5rem" height="2.5rem"></iconify-icon></div>',
       nextArrow:' <div class="next-arrows"><iconify-icon icon="mingcute:right-line" width="2.5rem" height="2.5rem"></iconify-icon></div>',
       responsive: [
        {
          breakpoint: 768,
          settings: {
            arrows: false,
            
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            
          }
        }
      ]

    });
  });



  //Testiminial
$(document).ready(function(){
    $('.Testimonial-slider').slick({
       infinite:true,
       dots:false,
       autoplay:false,
       autoplaySpeed:false,
       arrows:false,
       slidesToShow: 3,
       slidesToScroll: 2,


       responsive: [
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
            infinite: true,
            dots: false
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }
        
      ]
    });
  });
          