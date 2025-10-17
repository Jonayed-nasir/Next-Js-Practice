import { notFound } from 'next/navigation'
import React from 'react'

export default function page({ params }) {
    const { id } = params
    if (id > "4") notFound()

  return (
    <div>
      <h1>Blog Post {id} </h1>
    </div>
  )
}
