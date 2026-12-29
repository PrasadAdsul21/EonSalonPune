import faceThreading from './FaceThreading.avif'
import faceWaxing from './FaceWaxing.jpg'
import chocolateWaxing from './ChocolateWaxing.png'
import ricaWaxing from './RicaWaxing.jpg'
import polishing from './Polishing.jpg'
import massage from './Massage.jpg'
import manicure from './Manicure.jpg'
import pedicure from './Pedicure.jpg'
import bleach from './Bleach.jpg'
import cleanup from './Cleanup.jpg'
import advancedFacial from './AdvancedFacial.jpg'
import hydraFacial from './HydraFacial.jpg'
import hairServices from './HairServices.jpg'
import hairColour from './HairColour.jpg'
import makeup from './Makeup.jpg'
import mensServices from './MensServices.jpg'
import type { CategoryId } from './business'

/** Category photos supplied in src/data; keys stay aligned with the typed salon catalogue. */
export const categoryImages: Record<CategoryId, string> = {
  'face-threading': faceThreading,
  'face-waxing': faceWaxing,
  'chocolate-waxing': chocolateWaxing,
  'rica-waxing': ricaWaxing,
  polishing,
  massage,
  manicure,
  pedicure,
  'bleach-dtan': bleach,
  cleanup,
  facial: advancedFacial,
  'hydra-facial': hydraFacial,
  'hair-services': hairServices,
  'hair-color': hairColour,
  makeup,
  'mans-services': mensServices,
}
