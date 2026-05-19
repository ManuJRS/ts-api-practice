interface User {
    id:number;
    name: string;
    usarname:string;
    email:string;
}

async function fetchUsers(): Promise<void> {
    const url = 'https://jsonplaceholder.typicode.com/users'
    try{
    console.log('obteniendo datos de la API...')
    const response = await fetch(url)
    if(!response.ok) {
        throw new Error(`Error en la red: ${response.status}`)
    }
    const users: User[] = await response.json()
    console.log('<---lista de usuarios--->')
    users.forEach(user => {
        console.log(`ID: ${user.id} | Nombre: ${user.name} | Email: ${user.email}`)
    })
    console.log('<---Fin--->')
    } catch (error) {
        console.log('Hubo un problema al obtener los datos', error)
    }
}

fetchUsers()