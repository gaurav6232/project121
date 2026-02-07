import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Browse() {
  const [currentStep, setCurrentStep] = useState(0);

  const boxes = [
    {
      id: 1,
      image: "https://plus.unsplash.com/premium_photo-1673029926899-2625d5f4b71a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1758314896569-b3639ee707c4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1758380742649-7c4063e670b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1755869474484-82c181d5367c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0N3x8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const handleNextFlip = () => {
    if (currentStep < boxes.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  return (
    <div className="w-full h-screen flex justify-between items-center relative bg-gray-100">

      {/* Left Box */}
      <div className='w-1/4 h-[80vh]   relative left-0.5'>
        <div className='w-full h-[77vh] bg-green-100 border-12 top-4 border-gray-300 rounded-2xl absolute'>
          <img className="w-full h-full rounded-2xl object-cover" src="https://plus.unsplash.com/premium_photo-1686090450479-370d5ddf4de1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG5hdHVyZSUyMG9mJTIwaG9tZXN8ZW58MHx8MHx8fDA%3D" alt="" />
        </div>
        <div className='w-full h-[78vh] bg-green-300 border-12 top-3 ml-16 border-gray-300 rounded-2xl absolute'>
          <img className="w-full h-full rounded-2xl object-cover" src="https://plus.unsplash.com/premium_photo-1664114275203-129294a76d13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fG5hdHVyZSUyMG9mJTIwaG9tZXN8ZW58MHx8MHx8fDA%3D" alt="" />
        </div>
        <div className='w-full h-[79vh] bg-green-500 border-12 top-2 ml-32 border-gray-300 rounded-2xl absolute'>
          <img className="w-full h-full rounded-2xl object-cover" src="https://plus.unsplash.com/premium_photo-1686090450467-3212162803e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTAxfHxuYXR1cmUlMjBvZiUyMGhvbWVzfGVufDB8fDB8fHww" alt="" />
        </div>
        <div className='w-full h-full bg-green-800 border-12 ml-48 border-gray-300 rounded-2xl absolute'>
          <img className="w-full rounded-2xl h-full object-cover" src="https://images.unsplash.com/photo-1687443824297-f9ef27ede4ce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIwfHxuYXR1cmUlMjBvZiUyMGhvbWVzfGVufDB8fDB8fHww" alt="" />
        </div>
      </div>

      {/* Center Panel */}
      <div className="w-1/2 h-[82vh] flex relative overflow-hidden">

        {/* Center Left Half */}
        <div className="w-1/2 h-full flex items-center justify-center border-2 border-gray-500 text-white text-2xl font-bold bg-gray-400  rounded-2xl">
          Center Left
        </div>

        {/* Center Right Half */}
        <div className="w-1/2 h-full flex items-center justify-center relative">
          {boxes.map((box, index) => {
            const isFlipped = index < currentStep;

            return (
              <motion.div
                key={box.id}
                className="w-[25vw] h-[80vh] absolute cursor-pointer"
                onClick={handleNextFlip}
                style={{
                  top: `${index * 12}px`,
                  perspective: "1000px",
                  zIndex: 100 - index,
                }}
              >
                <motion.div
                  animate={{
                    rotateY: isFlipped ? 180 : 0,
                    translateX: isFlipped ? "-100%" : "0%",
                  }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                  className="w-full h-full absolute"
                >
                  {/* Front Side */}
                  <div
                    className="absolute w-full h-full flex items-center justify-center text-white text-lg font-bold bg-gray-400  rounded-2xl"
                    style={{
                      backfaceVisibility: "hidden",
                    }}
                  >
                    SUPPORT FOR YOUTH {box.id}
                  </div>

                  {/* Back Side */}
                  <div
                    className="absolute w-full h-full rounded overflow-hidden"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <img
                      src={box.image}
                      alt={`Box ${box.id}`}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Right Box */}
      <div className='w-1/4 h-[80vh]   relative right-0 items-center'>
        <div className='w-full h-[77vh] bg-green-100 top-4 border-12 border-gray-300  rounded-2xl  absolute'>
          <img className="w-full h-full object-cover  rounded-2xl " src="https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGFuaW1hbHN8ZW58MHx8MHx8fDA%3D" alt="" />
        </div>
        <div className='w-full h-[78vh] bg-green-300 border-12  rounded-2xl  top-3 right-16 border-gray-300 absolute'>
          <img className="w-full h-full object-cover  rounded-2xl " src="https://plus.unsplash.com/premium_photo-1666278379770-440439b08656?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YW5pbWFsc3xlbnwwfHwwfHx8MA%3D%3D" alt="" />
        </div>
        <div className='w-full h-[79vh] bg-green-500 border-12  rounded-2xl   top-2 right-32 border-gray-300 absolute'>
          <img className="w-full h-full object-cover  rounded-2xl " src="https://plus.unsplash.com/premium_photo-1669725687209-233e6c9f4eaf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fGFuaW1hbHN8ZW58MHx8MHx8fDA%3D" alt="" />
        </div>
        <div className='w-full h-[80vh] bg-green-800 border-12  rounded-2xl  right-48 border-gray-300 absolute'>
          <img className="w-full h-full object-cover  rounded-2xl " src="https://images.unsplash.com/photo-1557008075-7f2c5efa4cfd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTAyfHxhbmltYWxzfGVufDB8fDB8fHww" alt="" />
        </div>
      </div>
    </div>
  );
}
