/*
Template: Rovista - Elegant Restaurant HTML Template
Author: peacefulqode.co.in
Version: 1.0
Design and Developed by: Peacefulqode
*/

/*====================================
[  Table of contents  ]
======================================
==> Page Loader
==> Search Button
==> Sidebar Toggle
==> Sticky Header
==> Back To Top
======================================
[ End table content ]
======================================
*/
(function (jQuery) {
    "use strict";
    jQuery(window).on('load', function (e) {


        /*================================================
          Loader
       ================================================*/
        setTimeout(function () {
            var $preloader = jQuery("#pq-loading");
            $preloader.addClass("hide");
            setTimeout(function () {
                $preloader.remove();
            }, 300);
        }, 300);

        /*------------------------
                Hover Active
             --------------------------*/
        jQuery('.pq-hover-active').each(function () {

            var $container = jQuery(this);

            $container.find('.pq-hover-item').on({
                mouseenter: function () {

                    $container.find('.pq-hover-item').removeClass('pq-active');

                    jQuery(this).addClass('pq-active');

                }
            });

        });
        /*==================================================
       [ counter ]
   ==================================================*/

        jQuery(window).on('scroll', function () {
            jQuery('.pq-counter').each(function () {
                var $this = jQuery(this);
                var elementTop = $this.offset().top;
                var windowBottom = jQuery(window).scrollTop() + jQuery(window).height();
                // Check if the counter element is in the viewport
                if (windowBottom > elementTop) {
                    if (!$this.hasClass('counted')) { // Check if the animation has already run
                        $this.addClass('counted'); // Mark this counter as processed

                        // Animate the counter
                        $this.find('.pq-count').each(function () {
                            var $count = jQuery(this),
                                countTo = $count.attr('data-count');
                            var Toduration = Number($count.attr('data-pq-duration')); // Parse duration

                            function numberWithCommas(x) {
                                return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                            }

                            jQuery({ countNum: 0 }).animate({
                                countNum: countTo
                            }, {
                                duration: Toduration,
                                easing: 'swing',
                                step: function () {
                                    $count.text(numberWithCommas(Math.floor(this.countNum))); // Update number with commas
                                },
                                complete: function () {
                                    $count.text(numberWithCommas(this.countNum)); // Set the final value with commas
                                }
                            });
                        });
                    }
                }
            });
        });


        /*==================================
      Owl Carousel
  ==================================*/

        $('.owl-carousel').each(function () {

            var app_slider = $(this);

            var rtl = false;
            var prev = 'ti-angle-left';
            var next = 'ti-angle-right';

            if ($('body').hasClass('pq-is-rtl')) {
                rtl = true;
                prev = 'ti-angle-right';
                next = 'ti-angle-left';
            }

            app_slider.owlCarousel({

                rtl: rtl,

                items: app_slider.data("desk_num") || 3,

                loop: app_slider.data("loop") || false,

                margin: app_slider.data("margin") || 0,

                nav: app_slider.data("nav") || false,

                dots: app_slider.data("dots") || false,

                autoplay: app_slider.data("autoplay") || false,

                center: app_slider.data("center") || false,

                autoplayHoverPause: true,

                autoplayTimeout: app_slider.data("autoplay-timeout") || 3000,

                navText: [
                    "<i class='" + prev + "'></i>",
                    "<i class='" + next + "'></i>"
                ],

                responsive: {

                    0: {
                        items: app_slider.data("mob_sm") || 1,
                        nav: false,
                        dots: false
                    },

                    480: {
                        items: app_slider.data("mob_num") || 1,
                        nav: false,
                        dots: false
                    },

                    768: {
                        items: app_slider.data("tab_num") || 2
                    },

                    1024: {
                        items: app_slider.data("lap_num") || 3
                    },

                    1200: {
                        items: app_slider.data("desk_num") || 4
                    }

                }

            });

        });


        /*------------------------
       magnific-popup
    --------------------------*/

        jQuery('.popup-youtube, .popup-video, .popup-gmaps').magnificPopup({
            disableOn: 700,
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 160,
            preloader: false,
            fixedContentPos: false
        });

        jQuery('.gallery').each(function () { // the containers for all your galleries
            jQuery(this).magnificPopup({
                delegate: 'a', // the selector for gallery item
                type: 'image',
                gallery: {
                    enabled: true
                }
            });
        });

        /*------------------------
        Swiper
        --------------------------*/

        var swiper = new Swiper(".mySwiper", {
            spaceBetween: 30,
            effect: "fade",
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            }
        });

        /*================================================
    isotope
    ================================================*/


        // Initialize Isotope for Masonry Layout
        jQuery('.pq-masonry').isotope({
            itemSelector: '.pq-masonry-item',
            masonry: {
                columnWidth: '.grid-sizer', // Set column width for masonry layout
            }
        });

        // Initialize Isotope for Grid Layout
        jQuery('.pq-grid, .pq-job-list, .pq-job-grid').isotope({
            itemSelector: '.pq-grid-item, .pq-job-item, .pq-job-grid-item', // Define grid items
        });

        // Filter Items on Button Click
        jQuery('.pq-filter-button-group').on('click', '.pq-filter-btn', function () {
            var filterValue = jQuery(this).attr('data-filter'); // Get filter value from button
            jQuery('.pq-masonry').isotope({ filter: filterValue }); // Apply filter to masonry layout
            jQuery('.pq-grid, .pq-job-list, .pq-job-grid').isotope({ filter: filterValue }); // Apply filter to grid layout

            // Update active button state
            jQuery('.pq-filter-button-group .pq-filter-btn').removeClass('active');
            jQuery(this).addClass('active');

            // Check if .pq-end-message has the class 'visible' and remove it
            if (jQuery('.pq-end-message').hasClass('visible')) {
                jQuery('.pq-end-message').removeClass('visible');
            }

            updateFilterCounts(); // Update the item count
        });

        // Set Initial & Next Items Count
        var initial_items = 5; // Default initial items
        var next_items = 3; // Default number of items to load next

        // Retrieve item count settings from data attributes if available
        if (jQuery('.pq-masonry').length > 0) {
            initial_items = jQuery('.pq-masonry').data('initial_items') || initial_items;
            next_items = jQuery('.pq-masonry').data('next_items') || next_items;
        }

        if (jQuery('.pq-grid, .pq-job-list, .pq-job-grid').length > 0) {
            initial_items = jQuery('.pq-grid, .pq-job-list, .pq-job-grid').data('initial_items') || initial_items;
            next_items = jQuery('.pq-grid, .pq-job-list, .pq-job-grid').data('next_items') || next_items;
        }

        // Function to Show More Items
        function showNextItems(pagination) {
            var itemsMax = jQuery('.visible_item').length; // Get count of hidden items
            var itemsCount = 0;

            jQuery('.visible_item').each(function () {
                if (itemsCount < pagination) {
                    jQuery(this).removeClass('visible_item'); // Show next batch of items
                    itemsCount++;
                }
            });

            // Hide "Show More" button if all items are displayed
            if (itemsCount >= itemsMax) {
                jQuery('#showMore').hide();
                jQuery('.pq-end-meassge').addClass('visible'); // Show end message
            }

            jQuery('.pq-masonry, .pq-grid, .pq-job-list, .pq-job-grid').isotope('layout'); // Refresh Isotope layout
        }

        // Function to Hide Items on Load
        function hideItems(pagination) {
            var itemsMax = jQuery('.pq-filter-items').length; // Get total items count
            var itemsCount = 0;

            jQuery('.pq-filter-items').each(function () {
                if (itemsCount >= pagination) {
                    jQuery(this).addClass('visible_item'); // Hide extra items
                }
                itemsCount++;
            });

            // Hide "Show More" button if all items are already displayed
            if (itemsCount < itemsMax || initial_items >= itemsMax) {
                jQuery('#showMore').hide();
            }

            jQuery('.pq-masonry, .pq-grid, .pq-job-list, .pq-job-grid').isotope('layout'); // Refresh Isotope layout
        }

        // Function to Update Filtered Items Count
        function updateFilterCounts() {
            var itemElems = [];

            // Get filtered items for Masonry layout
            if (jQuery('.pq-masonry').length > 0) {
                itemElems = jQuery('.pq-masonry').isotope('getFilteredItemElements');
            }

            // Get filtered items for Grid layout
            if (jQuery('.pq-grid, .pq-job-list, .pq-job-grid').length > 0) {
                itemElems = jQuery('.pq-grid, .pq-job-list, .pq-job-grid').isotope('getFilteredItemElements');
            }

            var count_items = jQuery(itemElems).length; // Count filtered items

            // Show or hide "Show More" button based on item count
            if (count_items > initial_items) {
                jQuery('#showMore').show();
            } else {
                jQuery('#showMore').hide();
            }

            jQuery('.pq-filter-items').removeClass('visible_item'); // Show all items initially

            var index = 0;
            jQuery(itemElems).each(function () {
                if (index >= initial_items) {
                    jQuery(this).addClass('visible_item'); // Hide extra items
                }
                index++;
            });

            jQuery('.pq-masonry, .pq-grid, .pq-job-list, .pq-job-grid').isotope('layout'); // Refresh Isotope layout
        }

        // Check if click_to_load or scroll_to_load class exists
        if (jQuery('.click_to_load').length > 0) {
            // Click to Load More
            jQuery('#showMore').on('click', function (e) {
                e.preventDefault();

                var $loader = jQuery('#pq-loaderIcon'); // Get loader element
                $loader.show(); // Show loading icon

                setTimeout(function () {
                    showNextItems(next_items); // Load more items
                    $loader.hide(); // Hide loading icon
                }, 1500);
            });
        }

        // Scroll to Load More
        else if (jQuery('.scroll_to_load').length > 0) {
            var scrolling = false;
            jQuery(window).on('scroll', function () {
                if (!scrolling) {
                    scrolling = true;

                    var scrollPosition = jQuery(window).scrollTop() + jQuery(window).height();
                    var seventyFivePercent = jQuery(document).height() * 0.75; // 75% of page height

                    // Check if user has scrolled past 75% of the page
                    if (scrollPosition >= seventyFivePercent) {
                        var remainingItems = jQuery('.visible_item').length; // Get remaining hidden items

                        if (remainingItems > 0) { // If there are items to load
                            var $loader = jQuery('#pq-loaderIcon'); // Get loader
                            $loader.show(); // Show loader

                            setTimeout(function () {
                                showNextItems(next_items); // Load more items
                                $loader.hide(); // Hide loader

                                // Show "No More Items" message if all items are loaded
                                if (jQuery('.visible_item').length === 0) {
                                    jQuery('.end_message').show();
                                }

                                scrolling = false;
                            }, 2000); // Delay of 2 seconds
                        } else {
                            jQuery('.end_message').show(); // Show "No More Items" message
                            scrolling = false;
                        }
                    } else {
                        scrolling = false;
                    }
                }
            });
        }

        // Hide items initially
        hideItems(initial_items);
        /*================================================
      accordian
      ================================================*/
        jQuery('.pq-accordion-block .pq-accordion-box .pq-accordion-details').hide();
        jQuery('.pq-accordion-block .pq-accordion-box:first').addClass('pq-active').children().slideDown('slow');
        jQuery('.pq-accordion-block .pq-accordion-box').on("click", function () {
            if (jQuery(this).children('div.pq-accordion-details').is(':hidden')) {
                jQuery('.pq-accordion-block .pq-accordion-box').removeClass('pq-active').children('div.pq-accordion-details').slideUp('slow');
                jQuery(this).toggleClass('pq-active').children('div.pq-accordion-details').slideDown('slow');
            }
        });


        /*================================================
      Food Rotation Effect
      ================================================*/

        gsap.utils.toArray(".food").forEach((img) => {

            gsap.fromTo(img,
                {
                    rotation: 0
                },
                {
                    rotation: 1260,
                    ease: "none",
                    scrollTrigger: {
                        trigger: document.body,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: true,
                        invalidateOnRefresh: true
                    }
                }
            );

        });

        /*================================================
      up marquee
      ================================================*/
        const marquee = document.querySelector(".up-marquee");
        if (marquee) {
            marquee.innerHTML += marquee.innerHTML; // auto duplicate
            let pos = 0;
            let speed = 0.4;
            let contentHeight = marquee.scrollHeight / 2;
            function marqueeScroll() {
                pos -= speed;
                if (Math.abs(pos) >= contentHeight) {
                    pos = 0;
                }
                marquee.style.transform = `translateY(${pos}px)`;
                requestAnimationFrame(marqueeScroll);
            }
            window.addEventListener("load", () => {
                contentHeight = marquee.scrollHeight / 2;
                marqueeScroll();
            });
        }
    });

    /*------------------------
                    wow animation
         --------------------------*/
    new WOW().init();

    /*------------------------
           progressbar
       --------------------------*/
    jQuery(function ($) {

        $(".pq-progressbar-content").each(function () {

            let width = $(this).find(".progress-value").text();

            $(this).find(".show-progress")
                .css({
                    width: "0%",
                    display: "block",
                    height: "8px",
                    background: "var(--primary-color)"
                })
                .animate({
                    width: width
                }, 2000);

        });

    });


    /*================================================
        back to top 
    ================================================*/
    var progressPath = document.querySelector('.progress-wrap path');
    var pathLength = progressPath.getTotalLength();
    progressPath.style.transition = 'none';
    progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect();
    progressPath.style.transition = 'stroke-dashoffset 10ms linear';
    var updateProgress = function () {
        var scroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();
        var progress = pathLength - (scroll * pathLength / height);
        progressPath.style.strokeDashoffset = progress;
    };
    updateProgress();
    $(window).on('scroll', updateProgress);
    var offset = 50;
    var duration = 550;
    $(document).on('scroll', function () {
        if ($(this).scrollTop() > offset) {
            $('.progress-wrap').addClass('active-progress');
        } else {
            $('.progress-wrap').removeClass('active-progress');
        }
    });
    $(document).on('click', '.progress-wrap', function (event) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, duration);
        return false;
    });
})(jQuery);