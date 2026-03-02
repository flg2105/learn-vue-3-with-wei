<template>
  <h1>{{ message }}</h1>

  <button v-on:click="replaceText('v-on is fun!')">Replace text</button>
  <button @click="replaceText('v-on is fun!')">Replace text</button>
  <hr>
  <p>
    An input field where the user can ONLY enter numbers:
  </p>
  <input type="text" @keydown="handleInput($event)">
  
  <hr />
  <div style="width: 100px; height: 100px; background-color: aqua" @contextmenu.prevent="console.log('Show a custom context menu instead')"></div>

  <div id="mouseover" @mouseover="fun1">
    <textarea @mouseover.stop="fun2($event)">This is a text area</textarea>
  </div>

  <div>
    Press down the enter key will trigger a console log print:
    <input type="text" @keydown.enter="console.log('You pressed the enter key')" />
  </div>
</template>

<script setup>
import { ref } from 'vue'



let message = ref('Hello v-on!')

function replaceText(msg) {
  message.value = msg
}

function handleInput(event) {
  console.log(event)
  let keyCode = event.keyCode
  if(keyCode < 48 || keyCode > 57) {
    event.preventDefault()
  }
}

function fun1(){
  console.log('mouse over div')
}

function fun2(event){
  //event.stopPropagation()
  console.log('mouse over textarea')
}
</script>

<style scoped>
#mouseover {
  margin: 100px;
  text-align: right;
  background-color: purple;
  width: 300px;
  height: 300px;
}

</style>