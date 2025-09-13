let users = {
};

let name;
let age;

for (let i = 1; i <= 10; i++) {
    name = prompt(`Введите своё имя, пользователь ${i}`);
    do {
        age = +prompt(`Введите свой возраст, пользователь ${i}`);
        if (isNaN(age)) {
            alert("Ошибка ввода. Попробуйте еще раз");
        }
    } while (isNaN(age));
    
    users[`Пользователь - ${i}`] = {
        name: `Имя - ${name}`,
        age: `Возраст - ${age}`,  
    };  
};     
    
for (const key in users) {
    console.log(key);
    for (const key2 in users[key]) {
        console.log(users[key][key2]);
    }
}





