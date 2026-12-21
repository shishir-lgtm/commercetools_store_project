1. while woorking wiht cart we are extracting only relevent info from the whole cart object. CT stores the cart data on lineitems array like this const cart =cart.lineItems[0,1,2]and for one cart item we have all the detiales around tha product be its name,key,images.price,variant
   in all of this image,price,variant are array
   ................................................................................................
   cart=[items,1,2,3]
   |
   |
   id,key + name[],price[],images[],variant[] {images have multiple urls}
   | |
   (sku,size,description) or we can say product attributes
   (price have original,discount price)
   |  
   .................................................................................................
2. see by mistake i used object while returning the transformed data,but i have to use map method that is why i need to give it array and one more reason is that in future when we would be having multiple cart imtes then we would need map to give it to the content file
