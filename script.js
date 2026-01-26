$(document).ready(function () {

  // Draggable
  $('#dragBox').draggable();

  // Resizable
  $('#resizeBox').resizable();

  // Dialog
  $('#dialogBox').dialog({
    autoOpen: true,
    draggable: true,
    resizable: true
  });

  // Color Animation
  let toggled = false;

  $('#toggleBtn').click(function () {
    if (!toggled) {
      $('#colorBox').animate({
        width: '300px',
        backgroundColor: '#9f0000'
      }, 500);
    } else {
      $('#colorBox').animate({
        width: '200px',
        backgroundColor: '#fff'
      }, 500);
    }
    toggled = !toggled;
  });

  // Slider
  $('#singleSlider').slider({
    min: 0,
    max: 100,
    value: 0
  });

});