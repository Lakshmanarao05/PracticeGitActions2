import {test, expect} from '@playwright/test';
//test.describe.configure({mode:"serial"})
//test.describe.configure({mode:"parallel"})
test.describe("group1", async ()=>{
    test("Test1", async({page}) =>{
        console.log("This is test1.......")
    })
    test("Test2", async({page}) =>{
        console.log("This is test2.......")
    })
    test("Test3", async({page}) =>{
        console.log("This is test3.......")
    })
    test("Test4", async({page}) =>{
        console.log("This is test4.......")
    })
    test("Test5", async({page}) =>{
        console.log("This is test5.......")
    })


});