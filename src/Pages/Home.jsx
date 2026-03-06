    import React, { useEffect } from 'react'
    import {useDispatch,useSelector} from 'react-redux'
    import { fetchProducts } from '../slices/productStore'
    import ProductCart from '../Components/ProductCart'
import { Link } from 'react-router'


    const Home = () => {

    const dispatch=useDispatch()
    const {items,status}=useSelector((state)=>state.products)
    console.log(items)

    useEffect(()=>{
         
        if(status==="idle"){

            dispatch(fetchProducts())
        }
      
    },[status,dispatch])
    if(status=='loading'){
       return <div><h2>Loading....</h2></div>
    }

    return (
        <>
        <div>
            <Link className='border p-3 ml-10 rounded hover:bg-yellow-300 active:scale-90' to='/cartPage' >cartPage</Link>
        </div>
        <div className='flex flex-wrap w-full gap-2 m-4'>
        {items.map((item)=>(
            <ProductCart item={item}/>
        ))}
        </div>
        </>
    )
    }

    export default Home
