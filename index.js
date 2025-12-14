const users = [
    { firstname: "Vali", lastname: "Tursunov", age: 19 },
    { firstname: "Jamshid", lastname: "Rasulov", age: 25 },
    { firstname: "Malika", lastname: "Xolmatova", age: 21 },
    { firstname: "Sarvar", lastname: "Olimov", age: 28 },
    { firstname: "Ali", lastname: "Karimov", age: 22 },
    { firstname: "Ali", lastname: "Karimov", age: 22 },
    { firstname: "Vali", lastname: "Tursunov", age: 19 },
    { firstname: "Jamshid", lastname: "Rasulov", age: 25 },
    { firstname: "Malika", lastname: "Xolmatova", age: 21 },
    { firstname: "Sarvar", lastname: "Olimov", age: 28 },
    { firstname: "Olim", lastname: "Rahmonov", age: 24 },
    { firstname: "Diyor", lastname: "Saidov", age: 20 },
    { firstname: "Zafar", lastname: "Ismoilov", age: 27 },
    { firstname: "Aziza", lastname: "Abdullayeva", age: 23 },
    { firstname: "Shohruh", lastname: "Qodirov", age: 26 },
    { firstname: "Rustam", lastname: "Samatov", age: 22 },
    { firstname: "Nigora", lastname: "Ergasheva", age: 21 },
    { firstname: "Shahnoza", lastname: "Raximova", age: 24 },
    { firstname: "Bekzod", lastname: "Khudoyberdiyev", age: 29 },
    { firstname: "Muhammad", lastname: "Sobirov", age: 20 },
    { firstname: "Javlon", lastname: "Yusupov", age: 23 },
    { firstname: "Dilshod", lastname: "Nazarov", age: 30 },
    { firstname: "Madina", lastname: "Rasulova", age: 22 },
    { firstname: "Lola", lastname: "Khalilova", age: 19 },
    { firstname: "Sardor", lastname: "Ibragimov", age: 25 },
    { firstname: "Komil", lastname: "Otabekov", age: 28 },
    { firstname: "Abdulloh", lastname: "Mirzayev", age: 21 },
    { firstname: "Sayyora", lastname: "Turayeva", age: 23 },
    { firstname: "Ulug‘bek", lastname: "Olimov", age: 26 },
    { firstname: "Akbar", lastname: "Rahimov", age: 24 },
    { firstname: "Ziyoda", lastname: "Shuhratova", age: 22 },
    { firstname: "Sherzod", lastname: "Shodmonov", age: 27 },
    { firstname: "Durdona", lastname: "Qo‘ldosheva", age: 20 },
    { firstname: "Habib", lastname: "Tulkinov", age: 19 },
    { firstname: "Kamola", lastname: "Ismatova", age: 21 },
    { firstname: "Timur", lastname: "Rasulov", age: 23 },
    { firstname: "Jasur", lastname: "Olimxo‘jayev", age: 28 },
    { firstname: "Gulnora", lastname: "Karimova", age: 24 },
    { firstname: "Ilhom", lastname: "Sodiqov", age: 22 },
    { firstname: "Mubina", lastname: "Solieva", age: 25 },
    { firstname: "Ravshan", lastname: "Yuldashev", age: 29 },
    { firstname: "Shavkat", lastname: "Meliqo‘ziyev", age: 27 },
    { firstname: "Nilufar", lastname: "Ortiqova", age: 20 },
    { firstname: "Hamid", lastname: "Qurbonov", age: 23 },
    { firstname: "Rayhona", lastname: "Umarova", age: 22 },
    { firstname: "Jahongir", lastname: "Shokirov", age: 28 },
    { firstname: "Shoxruz", lastname: "Xolmatov", age: 24 },
    { firstname: "Oysulton", lastname: "Fayziyeva", age: 21 },
    { firstname: "Bexruz", lastname: "To‘xtayev", age: 26 },
    { firstname: "Samira", lastname: "Boboyeva", age: 19 },
    { firstname: "Laylo", lastname: "Abdullayeva", age: 20 },
    { firstname: "Elyor", lastname: "Qayumov", age: 25 },
    { firstname: "Shoira", lastname: "Ismoilova", age: 23 },
    { firstname: "Jasmina", lastname: "Qo‘chqorova", age: 22 }
];



const elUserList = document.querySelector(".js-user-list")
const elNameSortBtn = document.querySelector(".js-sort-name");
const elAgeSortBtn = document.querySelector(".js-sort-age");
const elRandomSortBtn = document.querySelector(".js-sort-random");

function handleRenderUsers(arr){
    elUserList.innerHTML = '';
    for(let user of arr){
        elUserList.innerHTML +=  `
        <li>
            <h3>To'liq ism: ${user.firstname} ${user.lastname}</h3>
            <p>Yosh: ${user.age}</p>
            <hr>
        </li>
        `
    }
};

handleRenderUsers(users);

const handleSortByAge = () => {
    users.sort( (a, b) => {
        return a.age - b.age
    } );
    handleRenderUsers(users);
};
const handleSortRandom = () => {
    users.sort(() => Math.random() - 0.5);
    handleRenderUsers(users);
};


const handleSortByName = () => {
    users.sort( (a, b) => {
        let firstUserName = a.firstname.toLowerCase().charCodeAt(0);
        let lastUserName = b.firstname.toLowerCase().charCodeAt(0);
        if(firstUserName < lastUserName) return -1;
        else return 1
    } )
    handleRenderUsers(users)
}

elAgeSortBtn.addEventListener("click", handleSortByAge)
elNameSortBtn.addEventListener("click", handleSortByName)
elRandomSortBtn.addEventListener("click", handleSortRandom);
