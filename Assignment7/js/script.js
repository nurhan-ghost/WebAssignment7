$(document).ready(function() {
  console.log("jQuery is ready!");

  $("#title").text("Welcome to Formula 1 World!");
  $(".f1-driver").css("color", "crimson");

  $("#hideBtn").click(()=> $("#info").hide());
  $("#showBtn").click(()=> $("#info").show());
  $("#toggleBtn").click(()=> $("#info").toggle());

  $("#fadeOut").click(()=> $("#car").fadeOut());
  $("#fadeIn").click(()=> $("#car").fadeIn());
  $("#fadeToggle").click(()=> $("#car").fadeToggle());

  $("#togglePanel").click(()=> $("#panel").slideToggle());

  $("#addRace").click(()=> $("#raceList").append("<li>British GP</li>"));
  $("#removeRace").click(()=> $("#raceList li:last").remove());

  $("#changeToRedBull").click(()=> $("#teamLogo").attr("src", "Images/RedBull.png"));
  $("#changeLink").click(()=> $("#teamLink").attr("href", "https://www.redbullracing.com"));

  $("input").keyup(function(){
    const name = $("#name").val();
    const email = $("#email").val();
    $("#output").text(`Hello ${name}, your email is ${email}`);
  });

 $("#startRace").click(function() {
  $("#carBox").animate({ left: "400px" }, 2000)
              .animate({ top: "100px" }, 1000)
              .animate({ left: "0px", top: "0px" }, 2000);
});


  $("#gallery img").hover(
    function() { $(this).fadeTo(200, 0.5); },
    function() { $(this).fadeTo(200, 1); }
  );

  $("#gallery img").click(function(){
    $(this).animate({width: "300px"}, 500)
           .animate({width: "150px"}, 500);
  });
});
