<script setup>
import { ref , watch } from 'vue';

const tdlist = ref([])
const addN = ref("")
const now = new Date
const gettime = () => {
    const y = now.getFullYear()
    const m = now.getMonth() + 1
    const d = now.getDate()
    return (y*10000)+(m*100)+d
}
const lasttime = ref(gettime())

const saved = localStorage.getItem('tdlist')
const sTime = localStorage.getItem('lasttime')
if (saved) {
    tdlist.value = JSON.parse(saved)
}
if (sTime) {
    lasttime.value = sTime
}
watch(tdlist, (newval) => {
    localStorage.setItem('tdlist', JSON.stringify(newval))
    localStorage.setItem('lasttime', gettime())
}, {deep: true})

if (gettime() > lasttime) {
        for (let i = 0;i < tdlist.value.length;i++) {
            tdlist.value[i].isDid = false
        }
    }

function add() {
    tdlist.value.push({
        name: addN.value,
        isDid: false,
    })
    addN.value = ""
}

function del(n) {
    tdlist.value.splice(n, 1)
}
</script>

<template>
    <div class="bod">
        <div class="title">每日待办事项</div>
        <span class="type">
            <input type="text" class="add-name" placeholder="添加待办事项" v-model="addN">
            <div class="add-todo" @click="add()">添加</div>
        </span>
        <div class="todo-list">
            <div class="todo" v-for="(item, index) in tdlist" :key="index">
                <span>
                    <input type="checkbox" class="did" v-model="item.isDid">
                    <div :class="{ 'complete': item.isDid, 'todo-name': !item.isDid }">{{item.name}}</div>
                </span>
                <div class="del" @click="del(index)">del</div>
            </div>
        </div>
    </div>
</template>

<style>
    body {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        margin: 0;
        background: #d5e8ef;
        height: 100vh;
        width: 100vw;
        user-select: none;
    }
</style>

<style scoped>
    .bod {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 90vw;
        height: 500px;
        padding-top: 20px;
        background: #d1eaed;
        border: 5px solid #86b3ad;
        border-radius: 20px;
        text-align: center;
        box-sizing: border-box;
    }
    .title {
        font-size: 40px;
        font-weight: 500;
        color: #86b3ad;
    }
    .todo-list {
        margin-top: 20px;
    }
    .todo {
        background:#efefef;
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 40px;
        width: 60vw;
        border-radius: 20px;
        border: 5px solid #bcddd3;
        padding: 20px;
        box-sizing: border-box;
        margin-top: 5px;
    }
    span {
        display: flex;
    }
    .did {
        height: 20px;
        width: 20px;
        accent-color:#bcddd3;
    }
    .del {
        color: red;
    }
    .add-name {
        border: 5px solid #bcddd3;
        height: 60px;
        width: 60vw;
        border-radius: 30px 0 0 30px;
        padding-left: 30px;
        box-sizing: border-box;
        outline: none;
        font-size: 15px;
    }
    .add-todo {
        background: #efefef;
        border: 5px solid #bcddd3;
        border-radius: 0 30px 30px 0;
        box-sizing: border-box;
        height: 60px;
        width: 80px;
        line-height: 50px;
        text-align: center;
        color: #86b3ad;
        font-size: 15px;
    }
    .type {
        margin-top: 20px;
    }
    .complete {
        text-decoration: line-through !important;
        opacity: 0.4;
    }
</style>
