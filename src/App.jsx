import { useState, useEffect } from 'react'
import axios from 'axios'
import { IoMdSunny, IoMdRainy, IoMdCloudy, IoMdSnow, IoMdThunderstorm, IoMdSearch } from 'react-icons/io'
import { BsCloudHaze2Fill, BsCloudDrizzle, BsEye, BsWater, BsThermometer, BsWind } from 'react-icons/bs'
import { TbTemperatureCelsius } from 'react-icons/tb'
import { ImSpinner8 } from 'react-icons/im'
function App() {
  const APIkey = '2066ce3e3e4efae28e7d2b92257b63bc';
  const [data, setdata] = useState(null);
  const [Location, setLocation] = useState("chandigarh");
  const [inputValue, setinputValue] = useState("");
  const [animate, setanimate] = useState(false);
  const [loading, setloading] = useState(false);
  const [errorMsg, seterrorMsg] = useState("");

  const handleInput = (e) => {
    setinputValue(e.target.value)
  }

  const handleSubmit = (e) => {
    if (inputValue !== "") {
      setLocation(inputValue)
    }
    const input = document.querySelector('input');
    if (input.value === '') {
      setanimate(true);
      setTimeout(() => {
        setanimate(false)
      }, 500);
    }
    input.value = ''
    e.preventDefault();
  }

  useEffect(() => {
    setloading(true)
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${Location}&units=metric&appid=${APIkey}`;
    axios.get(url).then((res) => {
      setTimeout(() => {
        setdata(res.data)
        setloading(false)
      }, 1500)
      console.log(res.data, "api-response")
    }).catch((err) => {
      console.log(err, "api-error")
      setloading(false)
      seterrorMsg(err)
    })
  }, [Location]);

  useEffect(() => {
    const timer = setTimeout(() => {
      seterrorMsg("")
    }, 2000)
    return () => clearTimeout(timer);
  }, [errorMsg])

  if (!data) {
    return (
      <div className='w-full h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ... bg-cover bg-center flex flex-col items-center justify-center '>
        <div>
          <ImSpinner8 className='text-5xl animate-spin text-white' />
        </div>
      </div>
    )
  }

  //icon according to weather
  let icon;

  switch (data.weather[0].main) {
    case 'Clouds':
      icon = <IoMdCloudy />;
      break;
    case 'Haze':
      icon = <BsCloudHaze2Fill />
      break;
    case 'Rain':
      icon = <IoMdRainy className='text-[#31cafb]' />
      break;
    case 'Clear':
      icon = <IoMdSunny className='text-[#ffde33]' />
      break;
    case 'Drizzle':
      icon = <BsCloudHaze2Fill className='text-[#31cafb]' />
      break;
    case 'Snow':
      icon = <IoMdSnow className='text-[#31cafb]' />
      break;
    case 'Thunderstorm':
      icon = <IoMdThunderstorm />
      break;
  }
  const date = new Date();
  return (
    <div className='w-full h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ... bg-cover bg-center flex flex-col items-center justify-center px-4 lg:px-0'>
      {errorMsg && <div className=' w-full max-w-[90vw] lg:max-w-[450px] bg-[#ff208c] text-white top-2 lg:top-10 p-4 capitalize rounded-full'>{`${errorMsg.response.data.message}`}</div>}
      <form className={`${animate ? 'animate-shake' : 'animate-none'} h-16 bg-black/30 w-full max-w-[450px] rounded-full backdrop-blur-[32px] mb-8`}>
        <div className='h-full relative flex items-center justify-between p-2'>
          <input onChange={(e) => handleInput(e)} className='flex-1 bg-transparent outline-none placeholder:text-white text-white text-[15px] font-light pl-6 h-full' type="text" placeholder='Search by city or Country' />
          <button type='submit' onClick={(e) => handleSubmit(e)} className='bg-gradient-to-r from-green-400 to-blue-500  hover:from-pink-500 hover:to-yellow-500 ... w-20 h-12 rounded-full flex justify-center items-center transition'>
            <IoMdSearch className='text-2xl text-white' />
          </button>
        </div>
      </form>
      <div className='w-full max-w-[450px] min-h-[584px] bg-black/20 text-white backdrop-blur-[32px] rounded-[32px] py-12 px-6'>
        {loading ? (<div className='w-full h-full flex  justify-center items-center'>
          <ImSpinner8 className='text-white text-5xl animate-spin' />
        </div>
        ) : (<div>
          <div className='bg-pink-100/30 rounded-[10px] flex items-center gap-x-5'>
            <div className='text-[87px]'>{icon}</div>
            <div>
              <div>
                <div className='text-2xl font-semibold'>{data.name},{data.sys.country}</div>
              </div>
              <div>
                {date.getUTCDate()}/{date.getUTCMonth() + 1}/{date.getFullYear()}
              </div>
            </div>
          </div>
          <div className='my-20'>
            <div className='flex justify-center items-center'>
              <div className='text-[144px] leading-none font-light'>{parseInt(data.main.temp)}</div>
              <div className='text-4xl'>
                <TbTemperatureCelsius />
              </div>
            </div>
            <div className='capitalize text-center'>{data.weather[0].description}</div>
          </div>
          <div className='max-w-[378px] mx-auto flex flex-col gap-y-6'>
            <div className='flex justify-between'>
              <div className='flex items-center gap-x-2'>
                <div className='text-[20px]'>
                  <BsEye />
                </div>
                <div>
                  visibility <span className='ml-2'>{data.visibility / 1000}km</span>
                </div>
              </div>
              <div className='flex items-center gap-x-2'>
                <div className='text-[20px]'>
                  <BsThermometer />
                </div>
                <div className='flex'>
                  Feels like <div className='ml-2 flex'>{parseInt(data.main.feels_like)}
                    <TbTemperatureCelsius />
                  </div>
                </div>
              </div>
            </div>
            <div className='flex justify-between'>
              <div className='flex items-center gap-x-2'>
                <div className='text-[20px]'>
                  <BsWater />
                </div>
                <div>
                  Humidity <span className='ml-2'>{data.main.humidity}%</span>
                </div>
              </div>
              <div className='flex items-center gap-x-2'>
                <div className='text-[20px]'>
                  <BsWind />
                </div>
                <div>
                  Wind <span className='ml-2'>{data.wind.speed}m/s</span>
                </div>
              </div>
            </div>
          </div>
        </div>)}
      </div>
    </div>
  )
}

export default App
