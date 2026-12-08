const STORAGE_KEY = "habits";

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits)); // сохранить под именем habits в записной книжке браузера(localstorage)
  // JSON.stringify(habits) — превратить массив в текст: [{"id":1,"name":"Зарядка"}]
  //
}

function load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  habits = raw ? JSON.parse(raw) : []; // JSON.parse(raw) — превратить текст обратно в массив из localstorage
}

const form = document.getElementById("habit-form"); /// берем элемент по id "habit-form" котрый яв-ся 'form'
const input = document.getElementById("habit-input"); // берем элемент по id 'habit-input' который яв-ся 'input' находящийся внутри 'form'
const list = document.getElementById("habit-list"); ///берем элемент по id 'habit-list' который яв-ся 'ul'

let habits = []; // это массив в котором будут хронится данные отдельно от разметки

function render() { // функция, которая рисует список из массива
  list.innerHTML = "";
  habits.forEach((habit) => {
    const li = document.createElement("li");
    li.textContent = habit.name; 
    list.appendChild(li); //«сделай дочерним», то есть вложи внутрь.
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // отменили перезагрузку страницы при отправке формы
  const name = input.value.trim(); // убрали пробелы по краям; пустую строку не добавляем
  if (name === "") return; //  «если пусто — выйди, ничего не добавляй». return = «прекратить выполнение функции здесь».

  habits.push({ id: Date.now(), name: name }); // добавили объект с уникальным id и названием в конец массива
  save(); 
  input.value = "";
  input.focus();
  render(); // функция, которая рисует список из массива
});

load();
render(); 
