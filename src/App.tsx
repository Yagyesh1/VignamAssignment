import About from './components/about/about'
import Bottom from './components/bottom'
import Header from './components/header/header'
import HeroSection2 from './components/heroSection2'
import Manufacture from './components/manufature/manufacture'
import CustomVideoPlayer from './components/VideoPlayer'
function App() {

  return (
    <div className='flex flex-col'>
        <section className='flex flex-col  h-screen w-screen bg-repeat' >
            <Header/>
            <HeroSection2/>
            <Bottom/>
        </section>
        <section id='CustomVideoPlayer'>
          <CustomVideoPlayer/>
        </section>
        <section id='About'>
          <About/>
        </section>
        <section id='manufacture'>
          <Manufacture/>
        </section>

    </div>
  )
}

export default App
