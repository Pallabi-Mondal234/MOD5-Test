/**
 * @file
 *   Provides slider funtionality.
 */

(function ($, Drupal, once) {
  Drupal.behaviors.sliderBehavior = {
    attach: function (context, settings) {
      once('sliderMovie', '.movie-slider', context).forEach(function (element) {
        $(element).slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: false,
          prevArrow: '<div class="arrow-left"><i class="bi bi-chevron-left"></i></div>',
          nextArrow: '<div class="arrow-right"><i class="bi bi-chevron-right"></i></div>',
          infinite: false,
          autoplaySpeed: 5000,
          draggable: false,
          dots: true
        })
      });
    }
  };
})(jQuery, Drupal, once);
