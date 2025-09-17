$(function () {
  let con01 = $("#con01").offset().top;
  let con02 = $("#con02").offset().top;
  let con03 = $("#con03").offset().top;
  let con04 = $("#con04").offset().top;
  let navTop = $("nav").offset().top;

  console.log(
    "#con01",
    con01,
    "#con02",
    con02,
    "#con03",
    con03,
    "#con04",
    con04,
    "#navTop",
    navTop
  );

  $(window).on("scroll", function () {
    let scTop = $(window).scrollTop();
    console.log("scTop", scTop);

    if (con02 <= scTop) {
      $("header").addClass("on");
    }

    if (scTop >= con01 && scTop < con02) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(0).addClass("on");
    } else if (scTop >= con02 && scTop < con03) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(1).addClass("on");
      $("#con02").addClass("on");
    } else if (scTop >= con03 && scTop < con04) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(2).addClass("on");
      $("#con03").addClass("on");
    } else if (scTop >= con04) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(3).addClass("on");
    }
  });

  $("header li").on("click", function () {
    let i = $(this).index();
    $("#navi li").removeClass("on");
    $("#navi li").eq(i).addClass("on");
    let target = $("section").eq(i).offset().top;
    $("html, body").animate({ scrollTop: target });
  });
  $("#navi li").on("click", function () {
    let i = $(this).index();
    $("#navi li").removeClass("on");
    $("#navi li").eq(i).addClass("on");
    let target = $("section").eq(i).offset().top;
    $("html, body").animate({ scrollTop: target });
  });

  $(".arrow img:nth-child(1)").on("click", function () {
    $(".arrow img:nth-child(2)").animate({ left: "0", top: "0" });
  });

  $(".arrow").on("mouseleave", function () {
    $(this).removeClass("on");
  });

  let total = $(".panel li").length;
  console.log(total);

  $(".arr li:nth-child(2) span:last-child").text(total);
  let i = 0;
  let stop;

  start();
  function fade() {
    $(".panel li").fadeOut();
    $(".panel li").eq(i).fadeIn();
    $(".navi li").removeClass("on");
    $(".navi li").eq(i).addClass("on");
    $(".arr li:nth-child(2) span:first-child").text(i + 1);
    let bar = 25 * (i + 1);
    $(".bar2 > div").animate({ width: `${bar}%` });
  }
  //   let stop;
  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0;
      } else {
        i++;
      }

      fade();
    }, 2000);
  }

  $(".next").on("click", function () {
    clearInterval(stop);
    if (i == total - 1) {
      i = 0;
    } else {
      i++;
    }
    fade();
    start();
  });
  $(".prev").on("click", function () {
    clearInterval(stop);
    if (i == 0) {
      i = total - 1;
    } else {
      i--;
    }
    fade();
    start();
  });

  $(".navi li").on("click", function () {
    clearInterval(stop);
    i = $(this).index();
    fade();
    start();
  });
});
