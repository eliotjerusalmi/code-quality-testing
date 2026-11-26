export function sayhello(name) {
    if(typeof name !== "string")
        throw new Error 
    return 'hello  $(name.toUpperCase())';

}

