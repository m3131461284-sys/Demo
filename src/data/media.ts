import wallMountedImg from '../assets/categories/wall-mounted.png';
import floorStandingImg from '../assets/categories/floor-standing.png';
import ceilingCassetteImg from '../assets/categories/ceiling-cassette.png';
import vrfImg from '../assets/categories/vrf.png';
import ceilingExposedImg from '../assets/categories/ceiling-exposed.png';
import ceilingConcealedImg from '../assets/categories/ceiling-concealed.png';

import premisesImg from '../assets/photos/premises.jpg';
import directorShahzadImg from '../assets/photos/director-shahzad-ali.jpg';
import directorZaheerImg from '../assets/photos/director-zaheer-abbas.jpg';
import workshopTeamImg from '../assets/photos/workshop-team.jpg';
import operatingPremisesImg from '../assets/photos/operating-premises.jpg';
import meetingAreaImg from '../assets/photos/meeting-area.jpg';
import adminWorkspaceImg from '../assets/photos/admin-workspace.jpg';

import recognitionGalleryImg from '../assets/credentials/recognition-gallery.jpg';
import dealershipGalleryImg from '../assets/credentials/dealership-gallery.jpg';
import mideaCertImg from '../assets/credentials/midea-2025-2026.jpg';
import airxCertImg from '../assets/credentials/airx-2025-2027.jpg';
import hitachiCertImg from '../assets/credentials/hitachi-2023.jpg';
import mideaMiaTrainingImg from '../assets/credentials/midea-mia-training.jpg';

export const categoryImages: Record<string, string> = {
  'wall-mounted': wallMountedImg,
  'floor-standing': floorStandingImg,
  'ceiling-cassette': ceilingCassetteImg,
  vrf: vrfImg,
  'ceiling-exposed': ceilingExposedImg,
  'ceiling-concealed': ceilingConcealedImg,
};

export const companyPhotos = {
  premises: premisesImg,
  directorShahzadAli: directorShahzadImg,
  directorZaheerAbbas: directorZaheerImg,
  workshopTeam: workshopTeamImg,
  operatingPremises: operatingPremisesImg,
  meetingArea: meetingAreaImg,
  adminWorkspace: adminWorkspaceImg,
};

export const credentialImages = {
  recognitionGallery: recognitionGalleryImg,
  dealershipGallery: dealershipGalleryImg,
  midea2025: mideaCertImg,
  airx2025: airxCertImg,
  hitachi2023: hitachiCertImg,
  mideaMiaTraining: mideaMiaTrainingImg,
};
