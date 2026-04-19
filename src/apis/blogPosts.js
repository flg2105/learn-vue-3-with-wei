const findAll = async () => {
    try {
        const response = await fetch('http://localhost:3000/blogPosts')
        if(!response.ok) {
            throw new Error(`Error fetching blog posts: ${response.statusText}`)
        }
        return await response.json()
    } catch(error) {
        console.error(error)
        throw error 
    }
}

const findById = async (id) => {
    try {
        const response = await fetch(`http://localhost:3000/blogPosts/${id}`)
        if(!response.ok) {
            throw new Error(`Error fetching blog post with id ${id}: ${response.statusText}`)
        }
        return await response.json()
    } catch (error) {
        console.error(error)
        throw error
    }
}

export default { findAll, findById }
