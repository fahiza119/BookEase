import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServiceList from "./components/serviceList";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import Footer from "./components/footer";

import services from "./data/services";

import CustomerReviews from "./components/CustomerReviews";

function App(){
  return(
    <div>
       <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
        }}
      />
      <Navbar />
      <Hero />
      <ServiceList services={services} />
      <BookingForm />
      <BookingList />
      <CustomerReviews />
      <Footer />
    </div>
  );
}
export default App;