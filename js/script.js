$(document).ready(function() {
    $('.menu-toggle').on('click', function() {
        $('.nav').slideToggle(300);
        $('.nav').toggleClass('active');
    });


    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });


    $(window).on('scroll', function() {
        var scrollPos = $(window).scrollTop() + 100;

        $('section').each(function() {
            var sectionTop = $(this).offset().top;
            var sectionBottom = sectionTop + $(this).outerHeight();

            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                var sectionId = $(this).attr('id');
                $('.nav-list li').removeClass('active');
                $('.nav-list a[href="#' + sectionId + '"]').parent().addClass('active');
            }
        });


        function updateScrollToTopButton() {
            var scrollTop = $(window).scrollTop();
            var windowHeight = $(window).height();
            var documentHeight = $(document).height();

            if (scrollTop > 300) {
                $('#scroll-to-top').fadeIn(300);
            } else {
                $('#scroll-to-top').fadeOut(300);
            }
        }

        $(window).on('scroll', function() {
            var scrollPos = $(window).scrollTop() + 100;

            $('section').each(function() {
                var sectionTop = $(this).offset().top;
                var sectionBottom = sectionTop + $(this).outerHeight();

                if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                    var sectionId = $(this).attr('id');
                    $('.nav-list li').removeClass('active');
                    $('.nav-list a[href="#' + sectionId + '"]').parent().addClass('active');
                }
            });

            updateScrollToTopButton();
        });

        $('#scroll-to-top').on('click', function() {
            $('html, body').animate({ scrollTop: 0 }, 800);
            return false;
        });

        updateScrollToTopButton();
    });

    $('#open-feedback').on('click', function(e) {
        e.preventDefault();
        $('#feedback-modal').fadeIn(300);
    });

    $('.modal-close').on('click', function() {
        $('#feedback-modal').fadeOut(300);
        resetForm();
    });

    $(window).on('click', function(e) {
        if ($(e.target).is('#feedback-modal')) {
            $('#feedback-modal').fadeOut(300);
            resetForm();
        }
    });

    $('#feedback-form').on('submit', function(e) {
        e.preventDefault();

        if (validateForm()) {
            // Симуляция AJAX-запроса
            var formData = $(this).serialize();

            $.ajax({
                type: 'POST',
                url: 'https://jsonplaceholder.typicode.com/posts',
                data: formData,
                beforeSend: function() {
                    $('.btn[type="submit"]').text('Отправка...').prop('disabled', true);
                },
                success: function(response) {
                    $('#form-success').fadeIn(300);
                    setTimeout(function() {
                        $('#feedback-modal').fadeOut(300);
                        resetForm();
                    }, 2000);
                },
                error: function() {
                    $('#form-error').fadeIn(300);
                    setTimeout(function() {
                        $('#form-error').fadeOut(300);
                        $('.btn[type="submit"]').text('Отправить').prop('disabled', false);
                    }, 2000);
                }
            });
        }
    });

    function validateForm() {
        var isValid = true;

        var name = $('#name').val().trim();
        if (name === '') {
            showError('name', 'Введите ваше имя');
            isValid = false;
        } else {
            hideError('name');
        }

        var email = $('#email').val().trim();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            showError('email', 'Введите ваш email');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('email', 'Введите корректный email');
            isValid = false;
        } else {
            hideError('email');
        }

        var message = $('#message').val().trim();
        if (message === '') {
            showError('message', 'Введите сообщение');
            isValid = false;
        } else {
            hideError('message');
        }

        return isValid;
    }

    function showError(field, message) {
        $('#' + field).next('.error-message').text(message);
        $('#' + field).css('border-color', '#ff0000');
    }

    function hideError(field) {
        $('#' + field).next('.error-message').text('');
        $('#' + field).css('border-color', '#000');
    }

    function resetForm() {
        $('#feedback-form')[0].reset();
        $('.error-message').text('');
        $('input, textarea').css('border-color', '#000');
        $('.btn[type="submit"]').text('Отправить').prop('disabled', false);
        $('#form-success, #form-error').hide();
    }


    var skillsData = [
        { name: 'HTML5', level: 90 },
        { name: 'CSS3', level: 85 },
        { name: 'JavaScript', level: 70 },
        { name: 'Git', level: 75 },
        { name: 'jQuery', level: 80 },
        { name: 'Python', level: 65 },
        { name: 'React', level: 60 },
        { name: 'Node.js', level: 55 }
    ];

    function createSkillCards() {
        var skillsGrid = $('.skills-grid');
        skillsGrid.empty();

        $.each(skillsData, function(index, skill) {
            var skillCard = $('<div>').addClass('skill-card');

            var title = $('<h3>').text(skill.name);
            var skillLevel = $('<div>').addClass('skill-level');
            var skillProgress = $('<div>').addClass('skill-progress')
                .text(skill.level + '%')
                .css('width', skill.level + '%');

            skillLevel.append(skillProgress);
            skillCard.append(title, skillLevel);
            skillsGrid.append(skillCard);
        });

        initCarousel();
    }


    var currentSlide = 0;
    var slidesToShow = 3;
    var totalSlides = skillsData.length;

    function initCarousel() {
        updateSlidesToShow();
        updateCarousel();
    }

    function updateCarousel() {
        var skillCards = $('.skill-card');
        var cardWidth = 100 / slidesToShow;
        var translateX = -currentSlide * cardWidth;

        $('.skills-grid').css('transform', 'translateX(' + translateX + '%)');
        $('.skill-card').css('min-width', cardWidth + '%');
    }

    $('.carousel-btn.next').on('click', function() {
        if (currentSlide < totalSlides - slidesToShow) {
            currentSlide++;
            updateCarousel();
        } else {
            currentSlide = 0;
            updateCarousel();
        }
    });

    $('.carousel-btn.prev').on('click', function() {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        } else {
            currentSlide = totalSlides - slidesToShow;
            updateCarousel();
        }
    });

    var carouselInterval = setInterval(function() {
        $('.carousel-btn.next').click();
    }, 4000);

    $('.skills-carousel').hover(
        function() {
            clearInterval(carouselInterval);
        },
        function() {
            carouselInterval = setInterval(function() {
                $('.carousel-btn.next').click();
            }, 4000);
        }
    );

    function updateSlidesToShow() {
        if ($(window).width() < 768) {
            slidesToShow = 1;
        } else if ($(window).width() < 1024) {
            slidesToShow = 2;
        } else {
            slidesToShow = 3;
        }

        if (currentSlide > totalSlides - slidesToShow) {
            currentSlide = Math.max(0, totalSlides - slidesToShow);
        }
    }

    $(window).on('resize', function() {
        updateSlidesToShow();
        updateCarousel();
    });

    $.getJSON('data/portfolio.json', function(data) {
        var portfolioGrid = $('.portfolio-grid');

        $.each(data.projects, function(index, project) {
            var portfolioItem = $('<article>').addClass('portfolio-item');

            var image = $('<img>').attr({
                'src': project.image,
                'alt': project.title
            });

            var title = $('<h3>').text(project.title);
            var description = $('<p>').text(project.description);

            portfolioItem.append(image, title, description);
            portfolioGrid.append(portfolioItem);

            portfolioItem.hide().delay(100 * index).fadeIn(500);
        });
    }).fail(function() {
        $('.portfolio-grid').html('<p>Ошибка загрузки портфолио. 💩</p>');
    });

    function checkVisibility() {
        $('section').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('visible');
            }
        });
    }

    $(window).on('scroll resize', checkVisibility);

    createSkillCards();
    checkVisibility();

    $('#scroll-to-top').hide();
});