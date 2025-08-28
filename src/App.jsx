import { useState } from 'react';
import DarkModeToggle from './component/DarkModeToggle'


const bodyParts = [
  { name: "Head", image: "/images/head.jpeg" },
  { name: "Eyes", image: "/images/eyes.jpeg" },
  { name: "Nose", image: "/images/nose.jpeg" },
  { name: "Mouth", image: "/images/mouth.jpeg" },
  { name: "Ears", image: "/images/ear.jpeg" },
  { name: "Hair", image: "/images/hair.jpeg" },
  { name: "Neck", image: "/images/neck.jpeg" },
  { name: "Shoulder", image: "/images/shoulder.jpeg" },
  { name: "Chest", image: "/images/chest.jpeg" },
  { name: "Back", image: "/images/back.jpeg" },
  { name: "Arm", image: "/images/arm.jpeg" },
  { name: "Elbow", image: "/images/elbow.jpeg" },
  { name: "Wrist", image: "/images/wrist.jpeg" },
  { name: "Hand", image: "/images/hand.jpeg" },
  { name: "Palm", image: "/images/palm.jpeg" },
  { name: "Fingers", image: "/images/finger.jpeg" },
  { name: "Thumb", image: "/images/thumb.jpeg" },
  { name: "Stomach", image: "/images/stomach.jpeg" },
  { name: "Waist", image: "/images/waist.jpeg" },
  { name: "Hip", image: "/images/hip.jpeg" },
  { name: "Leg", image: "/images/leg.jpeg" },
  { name: "Thigh", image: "/images/thigh.jpeg" },
  { name: "Knee", image: "/images/knee.jpeg" },
  { name: "Ankle", image: "/images/ankle.jpeg" },
  { name: "Foot", image: "/images/foot.jpeg" },
  { name: "Toes", image: "/images/toes.jpeg" },
  { name: "Forehead", image: "/images/forehead.jpeg" },
  { name: "Eyebrows", image: "/images/eyebrows.jpeg" },
  { name: "Eyelashes", image: "/images/eyelashes.jpeg" },
  { name: "Tongue", image: "/images/tongue.jpeg" },
  { name: "Teeth", image: "/images/teeth.jpeg" },
  { name: "Chin", image: "/images/chin.jpeg" },
  { name: "Cheek", image: "/images/cheek.jpeg" },
  { name: "Nails", image: "/images/nails.jpeg" },
  { name: "Heel", image: "/images/heel.jpeg" },
  { name: "Calf", image: "/images/calf.jpeg" },
  { name: "Shin", image: "/images/shin.jpeg" },
  { name: "Jaw", image: "/images/jaw.jpeg" },
  { name: "Lips", image: "/images/lips.jpeg" },
  { name: "Belly Button", image: "/images/bellybutton.jpeg" },
  { name: "Spine", image: "/images/spine.jpeg" },
  { name: "Ribs", image: "/images/ribs.jpeg" },
  { name: "Shoulder Blade", image: "/images/shoulderblade.jpeg" },
  { name: "Nape", image: "/images/nape.jpeg" },
  { name: "skull", image: "/images/skull.jpeg" },
  { name: "Groin", image: "/images/groin.jpeg" },
  { name: "Sole", image: "/images/sole.jpeg" },
  { name: "Bridge of Nose", image: "/images/bridge.jpeg" },
  { name: "Gums", image: "/images/gums.jpeg" },
];

export default function App() {
  const [selected, setSelected] = useState(null);

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
    setSelected(text);
  };

  return (
    <div className="min-h-screen bg-mint dark:bg-gray-900 text-gray-900 dark:text-white transition p-4">
      
        <DarkModeToggle/>
      <h1 className="text-3xl font-bold text-center mb-6">👶 Learn Body Parts</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5  gap-6">
        {bodyParts.map((part) => (
          <div
            key={part.name}
            onClick={() => speak(part.name)}
            className="bg-white dark:text-black  p-4 rounded-lg shadow text-center  border-[3px] border-black h-[200px] cursor-pointer hover:scale-105 transition"
          >
            <img src={part.image} alt={part.name} className="w-20 h-20 mx-auto mb-2" />
            <p className="text-lg font-medium">{part.name}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div className="text-center mt-6 text-xl">
          👉 You selected: <span className="font-bold text-white dark:text-mint">{selected}</span>
        </div>
      )}
    </div>
  );
}
