var translit = {
    'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'y',
    'к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f',
    'х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'
  };

  function toLatin(text) {
    var result = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      var low = ch.toLowerCase();
      if (translit[low] !== undefined) {
        var lat = translit[low];
        // сохраняем заглавную букву
        result += (ch !== low) ? lat.charAt(0).toUpperCase() + lat.slice(1) : lat;
      } else {
        result += ch;
      }
    }
    return result;
  }

  var p = document.getElementsByTagName('p');
  var surnameEl    = p[1].childNodes[1];   // фамилия
  var nameEl       = p[2].childNodes[1];   // имя
  var patronymicEl = p[3].childNodes[1];   // отчество

  var original = {
    surname:    surnameEl.innerText,
    name:       nameEl.innerText,
    patronymic: patronymicEl.innerText
  };

  document.getElementById('btnLat').onclick = function () {
    surnameEl.innerText    = toLatin(original.surname);
    nameEl.innerText       = toLatin(original.name);
    patronymicEl.innerText = toLatin(original.patronymic);
  };

  document.getElementById('btnCyr').onclick = function () {
    surnameEl.innerText    = original.surname;
    nameEl.innerText       = original.name;
    patronymicEl.innerText = original.patronymic;
  };