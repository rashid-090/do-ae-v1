import Image from "next/image";
import {Banner, Ourworks, About, Service} from './components'
import TextReveal from "./components/ui/home/animations/TextReveal";
export default function Home() {
  return (
    <>
    <Banner/>
    <About/>
    <Ourworks/>
    <Service/>
    <Banner/>
    </>
  );
}
