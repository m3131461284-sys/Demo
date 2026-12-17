import type { Category } from '../types';
import { categoryImages } from './media';

export const ILLUSTRATIVE_EQUIPMENT_CAPTION = 'Illustrative equipment image';

export const categories: Category[] = [
  {
    slug: 'wall-mounted',
    name: 'Wall-mounted',
    tagline: 'Residential and compact spaces.',
    description: 'A familiar indoor split-unit format for individual rooms and small offices.',
    idealApplications: 'Homes, apartments, cabins and small offices.',
    selectionConsiderations:
      'Space available, room size, indoor unit placement and electrical requirements.',
    image: categoryImages['wall-mounted'] ?? '',
    imageCaption: ILLUSTRATIVE_EQUIPMENT_CAPTION,
    pdfPage: 10,
  },
  {
    slug: 'floor-standing',
    name: 'Floor-standing',
    tagline: 'High-capacity room applications.',
    description:
      'A floor-mounted indoor unit format for spaces where wall or ceiling installation is less suitable.',
    idealApplications: 'Showrooms, large reception areas and halls.',
    selectionConsiderations:
      'Floor footprint, airflow direction, capacity and access for servicing.',
    image: categoryImages['floor-standing'] ?? '',
    imageCaption: ILLUSTRATIVE_EQUIPMENT_CAPTION,
    pdfPage: 11,
  },
  {
    slug: 'ceiling-cassette',
    name: 'Ceiling cassette',
    tagline: 'Discreet ceiling integration.',
    description:
      'A ceiling-mounted indoor unit format designed to integrate with suitable suspended ceilings.',
    idealApplications: 'Offices, retail spaces, meeting rooms and hospitality settings.',
    selectionConsiderations: 'Ceiling void, drainage route, layout and service access.',
    image: categoryImages['ceiling-cassette'] ?? '',
    imageCaption: ILLUSTRATIVE_EQUIPMENT_CAPTION,
    pdfPage: 12,
  },
  {
    slug: 'vrf',
    name: 'VRF',
    tagline: 'Multi-zone variable refrigerant flow.',
    description:
      'Variable Refrigerant Flow (VRF) systems connect multiple indoor units to a shared outdoor system, allowing refrigerant flow to vary according to zone requirements.',
    idealApplications:
      'Office buildings, hotels, retail developments and other multi-zone commercial spaces.',
    selectionConsiderations:
      'Zone loads, system capacity, refrigerant piping routes and manufacturer requirements.',
    image: categoryImages.vrf ?? '',
    imageCaption: ILLUSTRATIVE_EQUIPMENT_CAPTION,
    pdfPage: 13,
  },
  {
    slug: 'ceiling-exposed',
    name: 'Ceiling Exposed (RCM)',
    tagline: 'Surface-mounted ceiling comfort.',
    description:
      'Ceiling-exposed air conditioners are mounted directly below the ceiling, with the indoor unit visible. They offer a practical solution where recessed ceiling space is limited.',
    idealApplications: 'Offices, showrooms, restaurants and other commercial spaces.',
    selectionConsiderations:
      'Ceiling strength, mounting position, airflow direction, drainage and access for servicing.',
    image: categoryImages['ceiling-exposed'] ?? '',
    imageCaption: ILLUSTRATIVE_EQUIPMENT_CAPTION,
    pdfPage: 14,
  },
  {
    slug: 'ceiling-concealed',
    name: 'Ceiling concealed',
    tagline: 'Integrated interior solutions.',
    description:
      'A concealed indoor equipment format installed within an appropriate ceiling void, with air distributed through suitable outlets.',
    idealApplications: 'Hotels, premium interiors and commercial spaces.',
    selectionConsiderations:
      'Available ceiling space, airflow layout, access and ductwork requirements.',
    image: categoryImages['ceiling-concealed'] ?? '',
    imageCaption: ILLUSTRATIVE_EQUIPMENT_CAPTION,
    pdfPage: 15,
  },
];
