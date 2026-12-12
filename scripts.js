const input = document.querySelector(".called")
const screen = document.querySelector(".under")
const sbd = document.querySelector(".settingBd")
const savedTD = localStorage.getItem("todolist")
const savedST = localStorage.getItem("settings")
const getDate = () => {
    const now = new Date()
    let Y = now.getFullYear()
    let M = now.getMonth()+1
    let D = now.getDate()
    let N = Y * 10000 + M * 100 + D
    return N
}
let todo_list = [["我的todo", false, 0, "-"]]
let settings = {
    autochange: [false, "每天自动取消勾选所有todo"],
    localsave: [false, "允许该网站本地保存数据"]
}
let setBDopen = false
if (savedTD){
    todo_list = JSON.parse(savedTD)
}
if (savedST){
    settings = {...settings, ...JSON.parse(savedST)}
}

function save(){
    if (settings.localsave[0]){
        localStorage.setItem("todolist", JSON.stringify(todo_list))
        localStorage.setItem("settings", JSON.stringify(settings))
        console.log("saved");
    }
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function update(){
    for (let i = 0;i < todo_list.length;i++){
        todo_list[i][2] = i
        if (todo_list[i][3] != "-"){
            if (todo_list[i][3] < getDate() && settings.autochange[0]){
                todo_list[i][1] = false
            }
        }
    }
    save()
    show()
}

function add(){
    let name = escapeHTML(input.value)
    if (name === ""){return}
    todo_list.push([name, false, todo_list.length, "-"])
    input.value = ""
    update()
}

function del(s){
    const id = Number(s.closest(".todo").id)
    todo_list.splice(id, 1)
    update()
}

function change(s){
    const id = Number(s.closest(".todo").id)
    todo_list[id][1] = s.checked
    todo_list[id][3] = getDate()
    update()
}

function show(){
    screen.innerHTML = todo_list.map(i => `
<div class="todo" id="${i[2]}">
    <div class="linr">
        <input type="checkbox" class="isCom" ${i[1] ? "checked" : ""} onchange="change(this)">
        <div class="${i[1] ? "name Y" : "name"}" >${i[0]}</div>
    </div>
    <div class="linr">
        <div class="lastD">${i[3]}</div>
        <div class="del" onclick="del(this)">del</div>
    </div>
</div>
`).join('')
}

function ocsetBD(){
    let l = Object.entries(settings)
    if (!setBDopen){
        sbd.innerHTML = Object.entries(settings).map(i => 
`<div class="choose" id="${i[0]}">
    <input type="checkbox" class="sb ${i[0]}" onchange="stgC()" ${i[1][0] ? "checked" : ""}>
    <div class="sc">${i[1][1]}</div>
</div>`).join('')
        sbd.style.display = "block"
        for (let i of l){
            const set = document.querySelector(".sb."+i[0])
            set.checked = i[1][0]
        }
    } else {
        sbd.style.display = "none"
    }
    setBDopen = !setBDopen
}

function stgC(){
    let l = Object.entries(settings)
    for (let i of l){
        const s = document.querySelector("."+i[0])
        settings[i[0]][0] = s.checked
    }
    if (!settings.localsave[0]){
        localStorage.removeItem("todolist")
        localStorage.removeItem("settings")
    }
    console.log(settings)
    save()
}

update()