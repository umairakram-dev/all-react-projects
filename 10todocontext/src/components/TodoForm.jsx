
import React, { useState } from 'react'
import { useTodo } from '../contexts/TodoContext'


function TodoForm() {
    //sab sa phala state define karni ha individual todo ka liya 
    const [todo , setTodo]= useState("")
    const {addTodo}=useTodo() // jo bi functionality chahiya wo usetodo sa laoo or carly braces ma addto(isko functionality ha)
    
    const add = (e) =>{
        e.preventDefault()   // e.preventDefault(): page ko refresh hone se rokta hai.

        if (!todo) return

        // addTodo({id:Date.now(),todo:todo, completed:false}) // array ka andar object ha is liya object pass kia ha jasa id..
        addTodo({ todo:todo , completed:false}) // is ki jaga kuch bi ni likhna just completed or todo bas
        setTodo("")
    } 
    //id:Date.now() agar ma chachoo isa remove kar sakta hoo addtodo ma sa q ka mana phala hi app.jsx ma ya sab 
    //kar diya ha 
         

    return (
        <form onSubmit={add} className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg
                px-3 outline-none duration-150
                bg-white/20 py-1.5"
                value={todo} //kuch bi change aya to hamara state ma dal doo jo uper banaya ha
                onChange={(e)=> setTodo(e.target.value)}// onchange(Jab user input field mein kuch type karta hai, onChange event trigger hota hai.)
                //onchange ma ==Ye React mein input field ki value ko state mein store karne ke liye use hota hai.
                //e ka matlab event object hai. e.target us HTML element ko refer karta hai jahan event hua hai.
                // e.target.value(current value deta hai.)
//settodo(Ye React state update karta hai aur input ki new value todo state mein save kar deta hai.)
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;
