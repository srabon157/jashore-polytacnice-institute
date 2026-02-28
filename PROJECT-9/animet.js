
let navbar = ()=>{
    
let timeline = gsap.timeline()

timeline.from('.navbar-brand , .nav-item .nav-link , #navbar-icon',{
    y:-50,
    duration:.8,
    opacity:0,
    stagger:.3,
})
};navbar();

let slider = ()=>{
    let timeline = gsap.timeline()
timeline.from("#best-it",{
    x:-50,
    duration:.5,
    delay:1.2,
    opacity:0,
})
timeline.from(".slider-text",{
    x:50,
    duration:.5,
    opacity:0,
})
timeline.from(".slider-p-text",{
    x:-50,
    duration:.5,
    opacity:0,
})
timeline.from("#slider-btn-1",{
    x:-50,
    duration:.5,
    opacity:0,
},"mim")
timeline.from("#slider-btn-2",{
    x:50,
    duration:.5,
    opacity:0,
},"mim")
}; slider();

let slider_bottom = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#slider-bottom-container',
            scroller:'body',
             
            start:"top 80%"
        }
    });
    
     timeline.from("#slider-bottom",{
        y:-50,
        duration:1,
        opacity:0,
        stagger:.4,
       
     })
};slider_bottom()
 
let aboutus = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#about-us-container',
            scroller:'body',
            
            start:"top 50%"
        }
    });
     timeline.from("#about-us",{
        x:-100,
        duration:1.2,
        opacity:0,
     },"hira")
     timeline.from("#about-us1",{
        x:100,
        duration:1.2,
        opacity:0,
     },"hira")

     timeline.from('#about-us-text',{
        x:50,
        delay:.5,
        opacity:0,
        duration:.8,
        stagger:.2
     },"hira")

}; aboutus()

let Services = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#Services-container',
            scroller:'body',
             
            start:"top 45%"
        }
    });
     timeline.from("#Services-headind",{
        y:-100,
        duration:.8,
        opacity:0,
     })
     timeline.from("#service-card-1",{
        x:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'hiramoni')
     timeline.from("#service-card-2",{
        y:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'hiramoni')
     timeline.from("#service-card-3",{
        x:50,
        opacity:0,
        duration:.8,
        stagger:1
     },'hiramoni')
}; Services()

let projects = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#project-container',
            scroller:'body',
           
            start:"top 35%"
        }
    });
     timeline.from("#project-heading",{
        y:-100,
        duration:.8,
        opacity:0,
     })
     timeline.from("#project-image-1",{
        x:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
     timeline.from("#project-image-2",{
        y:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
     timeline.from("#project-image-3",{
        x:50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
};projects()

let blog = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#blog-container',
            scroller:'body',
            
            start:"top 35%"
        }
    });
     timeline.from("#blog-heading",{
        y:-100,
        duration:.8,
        opacity:0,
     })
     timeline.from("#blog-card-1",{
        x:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
     timeline.from("#blog-card-2",{
        y:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
     timeline.from("#blog-card-3",{
        x:50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
};blog()

let Testimonial = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger: "#Testimonial-container",
            scroller:'body',
            
            start:"top 45%"
        }
    });
     timeline.from("#Testimonial-heading",{
        y:-100,
        duration:.8,
        opacity:0,
     })
     timeline.from("#Testimonial-card",{
        y:-50,
        opacity:0,
        duration:.8,
        stagger:1
     })
    
};Testimonial()

let tuch = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#tuch-container',
            scroller:'body',
            
            start:"top 35%"
        }
    });
     timeline.from("#tuch-heading",{
        y:-100,
        duration:.8,
        opacity:0,
     })
     
};tuch()

let tuch2 = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#tuch-container',
            scroller:'body',
            
            start:"top 35%"
        }
    });
     
     timeline.from("#tuch2-card-1",{
        x:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
     timeline.from("#tuch2-card-2",{
        y:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')
     timeline.from("#tuch2-card-3",{
        x:50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayed')

     timeline.from("#tuch-from-1",{
        x:-50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayedd')
     timeline.from("#tuch-from-2",{
        x:50,
        opacity:0,
        duration:.8,
        stagger:1
     },'sayedd')
};tuch2()

let footer = ()=>{
    let timeline = gsap.timeline({
        scrollTrigger:{
            trigger:'#footer-container',
            scroller:'body',
            
            start:"top 80%"
        }
    });
     
     timeline.from("#footer-cec-1",{
        y:-50,
        opacity:0,
        duration:.8,
        stagger:.2
     })
      
    
};footer()
 