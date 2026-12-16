
import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

    // const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout/>,
//     children: [
//       {
//         path: "",
//         element: <Home />
//       },
//       {
//         path: "about",
//         element: <About />
//       },
//       {
//         path: "contact",
//         element: <Contact />
//       }
//     ]
//   }
// ])

    return (
        <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
            Github followers: {data.followers}

            <img
                src={data.avatar_url}
                alt="Git picture"
                width={300}
            />
        </div>
    )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch(
        'https://api.github.com/users/313-ibra'
    )

    return response.json()
}
