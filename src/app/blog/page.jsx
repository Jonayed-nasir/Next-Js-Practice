import Link from 'next/link'

function BlogPage() {

  const blog = [
    {
      id: 1,
      title: "first blog",
      description: "this is first blog description"
    },
    {
      id: 2,
      title: "second blog",
      description: "this is second blog description"
    },
     {
      id: 3,
      title: "thard blog",
      description: "this is thard blog description"
    },
     {
      id: 4,
      title: "4 blog",
      description: "this is 4 blog description"
    },
    {
      id: 5,
      title: "5 blog",
      description: "this is 5 blog description"
    },
       {
      id: 6,
      title: "6 blog",
      description: "this is 6 blog description"
    },
  ]

  return (
    <div>
        <h1 className='text-5xl text-red-400 text-center mt-14 font-extrabold'>This is Blog Page</h1>

        <ul className="text-2xl">
          {blog.map(item => (
            <li key={item.id}> <Link href={`/blog/${item.id}`} > {item.title} </Link></li>
          ))}
        </ul>
    </div> 
  )
}

export default BlogPage
