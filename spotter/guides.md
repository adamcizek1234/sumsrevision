# The numbers in the university's guides to its lab models, and the picture that shows each one in the app.
# = guide | model | model number | region | the lab model in rhodri/data.json that we have photos of, or -
# @ a part of the guide, where its numbers start again
# number | picture | pin on it, as the pin is named: a photo of the model itself if it shows it, or a stand-in (a 3D picture,
#   or a photo of another lab model). "-" for the picture means nothing shows it clearly yet; then comes our name for it.
# also: 3D pins that show something on a lab model under another name. Pins with the same name as something here, and pins with
#   questions in rhodri/data.json (which come from the models' own lists), count as on a lab model without being listed.
# build.py uses this for "One model" and to put the lab models first in the quiz.

= breast | Breast | MS7 | thorax | -
1 | breast-inside | Lobe of the mammary gland
2 | - | Lobule of the mammary gland
3 | breast-inside | Lactiferous ducts
4 | breast-ducts | Lactiferous sinus
5 | breast-front | Areola
6 | breast-inside | Nipple
7 | - | Connective tissue and fat
8 | breast-fat | Fat
9 | pectoral-fascia | Pectoral fascia
10 | chest-front | Pectoralis major
11 | breast-inside | Areolar glands (of Montgomery)
12 | - | Skin

= coronalhead | Head, cut in slices and in the midline | MB20 | head | -
@ Slice
1 | ph40 | Scalp
2 | ph72 | Frontal bone
3 | dural | Superior sagittal sinus
4 | ph40 | Falx cerebri
6 | brain-coronal | Grey matter of the frontal lobe
7 | brain-coronal | White matter of frontal lobe
8 | - | Orbital fat
9 | orbit-above | Optic nerve
10 | septum | Nasal septum
11 | ph72 | Superior nasal concha
12 | ph72 | Middle nasal concha
13 | head-section | Inferior nasal concha
14 | ethmoid-cells | Ethmoid sinus
15 | ph9 | Maxillary sinus
16 | ph37 | Zygomatic bone
17 | parotid | Temporalis
18 | parotid | Masseter muscle
19 | face | Buccinator
20 | ph72 | Hard palate
21 | neck-below | Molar tooth
22 | - | Buccal mucosa
23 | - | Mucosa of hard palate
24 | mouth-floor | Intrinsic muscles of the tongue
25 | neck-below | Mylohyoid
26 | mouth-floor | Sublingual gland
27 | head-section | Genioglossus
28 | mouth-floor | Geniohyoid muscle
29 | neck-below | Digastric (anterior belly)
30 | face-side | Platysma
@ Bones
A | skull-side | Parietal bone
B | ph72 | Frontal bone
C | tears | Nasal bone
D | septum | Ethmoid bone
E | ph72 | Sphenoid bone
F | pharynx-back | Occipital bone
G | ph72 | Maxilla
H | septum | Palatine bone
I | ph72 | Mandible
K | ph62 | Hyoid bone
L | atlas-axis | Atlas (C1)
M | atlas-axis | Axis (C2)
a | ph7 | Frontal sinus
b | pituitary | Sphenoidal sinus
@ Brain
A | brain-side | Cerebrum
B | ph73 | Thalamus and hypothalamus
C | pituitary | Midbrain
D | brainstem-front | Pons
E | ph73 | Medulla oblongata
@ Midline
1 | dural | Superior sagittal sinus
2 | dural | Tentorium cerebelli
3a | brain-mid | Body of the corpus callosum
3b | ph73 | Genu of corpus callosum
3c | ph73 | Splenium of corpus callosum
4 | ph73 | Anterior commissure
5 | ph73 | Interthalamic adhesion
6 | ph73 | Posterior commissure
7 | ph73 | Body of the fornix
8 | ph38 | Septum pellucidum
9 | ph73 | Medial thalamus
10 | brain-mid | Pineal gland
11 | pituitary | Pituitary gland
12 | ph73 | Mammillary body
13 | ph73 | Tectum of midbrain
14 | ph73 | Superior (anterior) medullary velum
15 | brain-side | Cerebellum
16 | brainstem-front | Pons
17 | orbit-above | Optic nerve
18 | ventricles | Third ventricle
19 | ventricles | Fourth ventricle
20 | ph73 | Cerebral aqueduct
21 | ph73 | Interventricular foramen
22 | spinal-nerve | Spinal cord
23 | ph62 | Larynx

= cranialfloor | Cranial floor | BS1 | neuro | cranial-floor
1 | ph1 | Transverse sinus
2 | ph0 | Sigmoid sinus
3 | ph1 | Superior petrosal sinus
4 | ph1 | Inferior petrosal sinus
5 | ph1 | Cavernous sinus
6 | ph0 | Intercavernous sinus
7 | ph0 | Occipital sinus
8 | ph0 | Internal carotid artery
9 | ph0 | Ophthalmic artery
11 | ph0 | Posterior communicating artery
12 | ph0 | Posterior cerebral artery
13 | ph2 | Basilar artery
14 | ph0 | Superior cerebellar artery
15 | ph0 | Labyrinthine artery
16 | ph0 | Anterior inferior cerebellar artery
17 | ph0 | Vertebral artery
18 | ph0 | Anterior spinal artery
19 | ph0 | Posterior inferior cerebellar artery
20 | ph0 | Middle meningeal artery
21 | ph1 | Diploic vein
22 | ph1 | Diploë
23 | ph0 | Olfactory bulb
24 | ph1 | Olfactory tract (CN I)
25 | ph1 | Optic nerve (CN II)
26 | ph73 | Oculomotor nerve (CN III)
27 | brainstem-front | Trochlear nerve (CN IV)
28 | ph1 | Trigeminal nerve (CN V)
29 | ph1 | Trigeminal ganglion
30 | ph1 | Ophthalmic nerve (CN V1)
31 | ph1 | Maxillary nerve (CN V2)
32 | ph1 | Mandibular nerve (CN V3)
33 | ph0 | Abducens nerve (CN VI)
34 | ph0 | Intermediate nerve of the facial nerve
35 | ph0 | Facial nerve (CN VII)
36 | ph0 | Vestibulocochlear nerve (CN VIII)
37 | ph0 | Glossopharyngeal nerve (CN IX)
38 | ph0 | Vagus nerve (CN X)
39 | ph0 | Accessory nerve (CN XI)
40 | ph0 | Hypoglossal nerve (CN XII)
41 | plexus-front | Cervical nerve
42 | ph1 | Pituitary gland

= deepface | Deep face | BS8/1 | head | -
1 | ph72 | Frontal bone
2 | tears | Nasal bone
3 | septum | Ethmoid bone
4 | ph72 | Sphenoid bone
5 | ph72 | Maxilla
6 | septum | Palatine bone
7 | ph72 | Mandible
8 | ph62 | Hyoid bone
9 | nose-side | Lateral nasal cartilage
10 | larynx-front | Thyroid cartilage
11 | ph72 | Superior nasal concha
12 | ph72 | Middle nasal concha
13 | head-section | Inferior nasal concha
14 | - | Palatine tonsil
15 | neck-below | Mylohyoid
16 | mouth-floor | Geniohyoid muscle
17 | mouth-floor | Sublingual gland
18 | mouth-floor | Submandibular gland
19 | carotids | Common carotid artery
20 | carotids | External carotid artery
21 | carotids | Internal carotid artery
22 | palate | Greater palatine artery
23 | orbit-above | Optic nerve
24 | brainstem-front | Trigeminal nerve
25 | ph1 | Trigeminal ganglion
26 | ph1 | Ophthalmic nerve (CN V1)
27 | ph1 | Maxillary nerve (CN V2)
28 | ph1 | Mandibular nerve (CN V3)
29 | olfactory | Olfactory nerves
30 | - | Palatine nerves
31 | - | Anterior ethmoidal nerve
32 | - | Greater palatine nerve
33 | - | Nasopalatine nerve
34 | infratemporal | Lingual nerve
35 | - | Pterygopalatine ganglion
36 | carotids | Vagus nerve
37 | mouth-floor | Hypoglossal nerve

= deepshoulder | Deep shoulder | NS17 | upper | deep-shoulder
1 | ph4 | Scapula
2 | ph4 | Acromion
3 | ph4 | Spine of scapula
4 | ph3 | Coracoid process
5 | ph6 | Clavicle
6 | ph3 | Humerus
7 | ph5 | Glenohumeral ligaments
8 | ph3 | Coracohumeral ligament
9 | ph3 | Coraco-acromial ligament
10 | ph5 | Conoid part of coracoclavicular ligament
11 | ph5 | Trapezoid part of coracoclavicular ligament
12 | ph3 | Subscapularis muscle
13 | ph3 | Long head of biceps brachii
14 | ph6 | Supraspinatus muscle
15 | ph4 | Infraspinatus muscle
16 | ph3 | Subacromial bursa
17 | ph3 | Subcoracoid bursa
18 | ph5 | Bursa between the tendons of teres major and latissimus dorsi

= ear | Ear, small model | DS3 | head | -
1 | ph37 | External acoustic meatus
2 | ear | Tympanic membrane
3 | ear-outer | Tympanic ring (bony)
4 | - | Tympanic cavity
5 | ear-tube | Opening of the auditory tube in the middle ear
6 | ear-tube | Opening of the auditory tube in the nasopharynx
7 | ear | Malleus
7a | ear | Head of malleus
7b | ear | Handle of malleus
7c | ear | Anterior process of malleus
8 | ear | Incus
8a | ossicles | Short limb of incus
8b | ear | Long limb of incus
9 | ear | Stapes
9a | stapes | Head of stapes
9b | stapes | Crus of stapes
9c | ear | Base of stapes
10 | ear | Lenticular process of incus
11 | ear | Chorda tympani
12 | - | Tensor tympani muscle
13 | labyrinth | Vestibule of the inner ear
14 | ear | Oval window
15 | - | Cochlear promontory
16 | - | Round window
17 | labyrinth | Lateral semicircular canal
17a | labyrinth | Ampulla of the lateral semicircular canal
18 | labyrinth | Anterior semicircular canal
18b | labyrinth | Ampulla of the anterior semicircular canal
19 | labyrinth | Posterior semicircular canal
19c | labyrinth | Ampulla of the posterior semicircular canal
20 | ear | Cochlea
21 | brainstem-front | Vestibulocochlear nerve

= earbig | Ear, large model | DS1 | head | -
1 | ph72 | Helix
2 | ph72 | Scapha
3 | ph72 | Antihelix
4 | ph72 | Crus of antihelix
5 | ph72 | Triangular fossa of antihelix
6 | ph72 | Tragus
7 | ph72 | Antitragus
8 | ph72 | Intertragic notch
9 | ph72 | Lobule of auricle
10 | ph37 | External acoustic meatus
11 | ear | Tympanic membrane
12 | eardrum | Tympanic annulus
13 | - | Branches of the deep auricular artery
14 | skull-inside | Arcuate eminence of the petrous part of the temporal bone
15 | carotids | Pyramid of the petrous part of the temporal bone
16 | carotids | Internal carotid artery
17 | skull-inside | Internal acoustic meatus
18 | skull-below | Stylomastoid foramen
19 | skull-side | Styloid process
20 | skull-below | Jugular fossa
21 | carotids | Internal carotid artery
22 | - | Tympanic cavity
23 | ear-tube | Opening of the auditory tube in the middle ear
24 | ear-tube | Opening of the auditory tube in the nasopharynx
25 | ear | Malleus
25a | ear | Head of malleus
25b | ear | Handle of malleus
25c | ossicles | Lateral process of malleus
26 | ear | Incus
26a | ossicles | Short limb of incus
26b | ear | Long limb of incus
27 | ear | Stapes
27a | stapes | Head of stapes
27b | stapes | Anterior limb of stapes
27c | ear | Base of stapes
28 | ear | Lenticular process of incus
29 | ear | Chorda tympani
30 | - | Tensor tympani muscle
31 | labyrinth | Vestibule of the inner ear
32 | ear | Oval window
33 | - | Cochlear promontory
34 | - | Round window
35 | labyrinth | Lateral semicircular canal
35a | labyrinth | Ampulla of the lateral semicircular canal
36 | labyrinth | Anterior semicircular canal
36b | labyrinth | Ampulla of the anterior semicircular canal
37 | labyrinth | Posterior semicircular canal
37c | labyrinth | Ampulla of the posterior semicircular canal
38 | ear | Cochlea
38a | ear | Basal turn of the cochlea
38b | labyrinth | Middle turn of the cochlea
38c | labyrinth | Apical turn (cupula) of the cochlea
39 | - | Osseous spiral lamina
40 | - | Scala tympani
41 | - | Scala vestibuli
42 | - | Saccule
43 | - | Utricle
44 | - | Ampulla of a semicircular duct
45 | brainstem-front | Vestibulocochlear nerve
46 | ear | Vestibular branch of the vestibulocochlear nerve
47 | ear | Cochlear branch of the vestibulocochlear nerve
48 | ear | Facial nerve in the facial canal

= elbow | Elbow joint | NS18 | upper | -
a | ph3 | Humerus
b | ph97 | Ulna
c | ph100 | Radius
1 | elbow-capsule | Articular capsule
2 | elbow-ligaments | Radial (lateral) collateral ligament
3 | elbow-ligaments | Ulnar collateral ligament
4 | elbow-ligaments | Annular ligament of the radius
5 | elbow-biceps | Tendon of biceps brachii at the elbow
6 | elbow-ligaments | Oblique cord
7 | forearm-interosseous | Interosseous membrane of the forearm

= eye | Eye | CS2 | head | eye
@ Muscles
1 | ph7 | Superior rectus muscle
2 | ph9 | Inferior rectus muscle
3 | ph10 | Medial rectus muscle
4 | ph7 | Lateral rectus muscle
5 | ph9 | Superior oblique muscle
6 | ph9 | Inferior oblique muscle
@ Eye
7 | ph10 | Sclera
8 | ph12 | Cornea
9 | ph11 | Choroid
10 | ph11 | Iris
11 | ph8 | Retina
12 | ph13 | Vitreous humour
13 | ph13 | Lens
14 | ph9 | Optic nerve sheath joining the sclera
15 | ph9 | Ciliary nerves entering the sclera
16 | ph9 | Optic nerve (CN II)
17 | ph11 | Ciliary muscle
18 | ph13 | Ciliary body
19 | ph11 | Vorticose vein
20 | ph11 | Long and short ciliary nerves
21 | ph8 | Macula
22 | ph8 | Retinal artery
23 | ph8 | Retinal vein
@ Tear system
9 | ph7 | Lacrimal sac
10 | ph7 | Superior part of the lacrimal sac

= eyeball | Eyeball | CS7 | head | -
1 | ph7 | Superior rectus muscle
2 | orbit-side | Inferior rectus
3 | orbit-above | Medial rectus
4 | orbit-side | Lateral rectus
5 | orbit-above | Tendon of superior oblique muscle
6 | orbit-side | Inferior oblique
7 | ph10 | Sclera
8 | ph12 | Cornea
9 | ph11 | Choroid
10 | ph11 | Iris
11 | ph8 | Retina
12 | eyeball | Vitreous body
13 | ph13 | Lens
14 | ph9 | Optic nerve sheath joining the sclera
15 | ph9 | Ciliary nerves entering the sclera
16 | orbit-above | Optic nerve
17 | ph11 | Ciliary muscle
18 | - | Corona ciliaris
19 | ph11 | Vorticose vein
20 | ph11 | Long and short ciliary nerves
21 | ph8 | Macula
22 | ph8 | Retinal artery
23 | ph8 | Retinal vein

= femalepelvis | Female pelvis | MO8 | pelvis | female-pelvis
1 | ph16 | Pubis
2 | pelvis-female | Ischium
3 | ph15 | Ilium
4 | hip-front | Iliac crest
5 | hip-bone | Acetabulum
6 | ph15 | Ischial tuberosity
7 | ph14 | Pubic symphysis
8 | pelvis-female-bones | Sacrum
9 | ph70 | Coccyx
10 | ph16 | Fifth lumbar vertebra
11 | ph17 | Sacral promontory
12 | ph15 | Sacrotuberous ligament
13 | hip-front | Obturator membrane
14 | ph14 | Iliacus muscle
15 | ph16 | Psoas major muscle
16 | ph15 | Piriformis muscle
17 | ph15 | Levator ani
17a | pelvic-floor | Pubococcygeus muscle
17b | pelvic-floor | Levator ani (iliococcygeus)
17c | anal-region | Coccygeus
18 | ph15 | Obturator internus muscle
19 | ph15 | Superficial transverse perineal muscle
19a | - | Greater vestibular gland (Bartholin's gland)
19b | - | Bulb of vestibule
20 | - | Deep transverse perineal muscle and perineal membrane
21 | perineum-male | Bulbospongiosus muscle
22 | ph71 | Ischiocavernosus muscle
23 | ph15 | External anal sphincter muscle
24 | ph20 | Labium majus
25 | ph20 | Labium minus
26 | ph20 | Clitoris
27 | - | Prepuce
28 | - | External opening of urethra
29 | - | External opening of vagina
30 | - | Vestibule of vagina
31 | - | Deep transverse perineal muscle
32 | perineum-male | Perineal membrane
33 | ph16 | Common iliac artery
34 | ph16 | Common iliac vein
35 | ph16 | Inferior vena cava
36 | ph16 | External iliac artery
37 | pelvic-arteries | Internal iliac artery
38 | pelvic-arteries | Obturator artery
39 | bladder-arteries | Superior vesical artery
40 | uterus-front | Uterine artery
41 | ph15 | Superior gluteal artery
42 | pelvic-arteries | Inferior gluteal artery
43 | pelvic-arteries | Internal pudendal artery
44 | ph15 | Sciatic nerve
45 | ph58 | Sacral plexus
46 | ph20 | Rectouterine pouch
47 | ph18 | Peritoneum
48 | ph16 | Rectum
49 | ph16 | Uterus
50 | ph14 | Isthmus of uterine tube
51 | ph16 | Ampulla of uterine tube
52 | ph16 | Fimbriae of uterine tube
53 | ph14 | Ovary
54 | ph16 | Ovarian ligament
55 | ph16 | Round ligament of the uterus
56 | ph14 | Broad ligament of the uterus
57 | - | Rectouterine fold
58 | ph20 | Vagina
59 | ph20 | Fornix of the vagina
60 | ph18 | Urinary bladder
61 | ph106 | Trigone of the bladder
62 | ph106 | Urethra
63 | ph16 | Ureter

= femalerepro | Female pelvis, cut in the midline | MS1 | pelvis | female-midline
1 | ph17 | Pubis
2 | ph20 | Sacral vertebrae
3 | ph20 | Coccygeal vertebrae
4 | ph20 | Labium majus
5 | ph20 | Labium minus
6 | ph20 | Clitoris
7 | ph19 | Urethra
8 | ph18 | Urinary bladder
9 | ph17 | Ureter
10 | ph20 | Vagina
11 | ph20 | Uterus
12 | ph20 | Cervix of the uterus
13 | ph20 | External os of the uterus
14 | ph18 | Uterine tube
15 | ph17 | Ovary
16 | ph19 | Ovarian ligament
17 | ph17 | Round ligament of the uterus
18 | ph18 | Rectum
19 | ph20 | External anal sphincter muscle
20 | ph17 | Common iliac artery
21 | ph17 | Common iliac vein
22 | ph20 | External iliac artery
23 | ph20 | External iliac vein
24 | ph20 | Internal iliac artery
25 | ph20 | Internal iliac vein
26 | ph18 | Peritoneum

= foot | Foot | NS9 | lower | foot
1 | ph25 | Tibia
2 | ph25 | Medial malleolus
3 | ph25 | Fibula
4 | ph23 | Lateral malleolus
5 | ph21 | Calcaneus
6 | ph26 | Talus
7 | ph27 | Navicular
8 | ph25 | First metatarsal
9 | ph23 | Fifth metatarsal
10 | ph21 | Tuberosity of 5th metatarsal
11 | ph24 | Tibialis anterior muscle
12 | ph24 | Extensor hallucis longus muscle
13 | ph24 | Extensor digitorum longus muscle
14 | ph24 | Fibularis (peroneus) tertius
15 | ph23 | Extensor digitorum brevis muscle
16 | ph28 | Extensor hallucis brevis muscle
17 | ph23 | Fibularis (peroneus) brevis
18 | ph23 | Fibularis (peroneus) longus
19 | ph33 | Calcaneal (Achilles) tendon
20 | ph29 | Flexor hallucis longus muscle
21 | ph26 | Flexor digitorum longus muscle
22 | ph22 | Flexor digitorum longus tendon
23 | ph22 | Quadratus plantae
24 | ph22 | Tibialis posterior tendon
25 | ph27 | Abductor hallucis muscle
26 | ph22 | Flexor hallucis brevis
27 | ph34 | Flexor digitorum brevis
28 | ph35 | Flexor digiti minimi brevis
29 | ph21 | Abductor digiti minimi muscle
30 | ph22 | Lumbricals of the foot
31a | ph32 | Oblique head of adductor hallucis
31b | ph32 | Transverse head of adductor hallucis
32 | ph30 | Plantar interossei
33 | ph21 | Dorsal interossei of the foot
34 | ph24 | Inferior extensor retinaculum
35 | ph26 | Flexor retinaculum of the foot
36 | ph21 | Superior fibular (peroneal) retinaculum
37 | ph21 | Inferior fibular (peroneal) retinaculum
38 | ph27 | Medial (deltoid) ligament
39 | ph23 | Anterior inferior tibiofibular ligament
40 | ph36 | Posterior tibiofibular ligament
41 | ph31 | Anterior tibial artery
42 | ph31 | Deep fibular (peroneal) nerve
43 | ph28 | Medial dorsal cutaneous nerve
44 | ph21 | Intermediate dorsal cutaneous nerve
45 | ph21 | Lateral dorsal cutaneous nerve
46 | ph21 | Lateral calcaneal branches of sural nerve
47 | ph31 | Dorsalis pedis artery
48 | ph28 | Deep plantar artery
49 | ph28 | Dorsal metatarsal arteries
50 | ph21 | Lateral calcaneal branches of fibular artery
51 | ph31 | Ramus communicans (communicating branch)
52 | ph29 | Posterior tibial artery
53 | ph26 | Medial calcaneal branches of posterior tibial artery
54 | ph22 | Medial plantar artery
55 | ph22 | Lateral plantar artery
56 | ph30 | Deep plantar arch
57 | ph30 | Plantar metatarsal artery
58 | ph29 | Tibial nerve
59 | ph22 | Medial plantar nerve
60 | ph22 | Lateral plantar nerve

= hand | Hand | NS13 | upper | -
I | ph94 | Extensor retinaculum
II | forearm-front-deep | Head of the ulna
III | ph100 | Radius
IV | carpals | Pisiform
a | forearm-back | Extensor digitorum
b | forearm-back | Tendon of the extensor digitorum muscle
c | hand-back | Extensor pollicis longus muscle
d | ph94 | Extensor pollicis brevis muscle
e | forearm-back | Abductor pollicis longus
f | forearm-back | Extensor digiti minimi muscle
g | forearm-front | Flexor carpi ulnaris
h | ph94 | Extensor carpi radialis longus muscle
i | forearm-back | Extensor carpi radialis brevis
k | hand-back | Dorsal interossei of the hand
l | hand-deep | Adductor pollicis
m | hand-palm | Abductor digiti minimi
n | hand-palm | Flexor digiti minimi muscle of the hand
o | hand-deep | Opponens digiti minimi muscle
p | ph103 | Tendon of flexor pollicis longus
q | hand-palm | Tendon of the flexor digitorum superficialis muscle
r | ph93 | Flexor retinaculum
s | hand-palm | Lumbricals
t | ph93 | Annular pulley
u | hand-pulleys | Cruciate pulley
v | ph93 | Flexor pollicis brevis muscle
w | ph103 | Opponens pollicis muscle
x | hand-palm | Abductor pollicis brevis
1 | forearm-front-deep | Radial artery
2 | forearm-front-deep | Ulnar artery
3 | ph93 | Superficial palmar arch
4 | hand-vessels | Palmar digital arteries
5 | hand-back-arteries | Dorsal metacarpal arteries
6 | ph93 | Ulnar nerve
6a | - | Palmar branch of the ulnar nerve
6b | ph97 | Dorsal branch of ulnar nerve
7 | hand-back | Superficial branch of the radial nerve
8 | cubital | Median nerve

= head | Head and neck, deep structures | CS17/2 | head | head-side
@ Head
1 | ph37 | Frontal bone
2 | ph37 | Parietal bone
3 | ph37 | Occipital bone
4 | ph72 | Sphenoid bone
5 | ph37 | Temporal bone
6 | ph37 | Nasal bone
7 | skull-inside | Cribriform plate
8 | skull-inside | Crista galli
9 | ph37 | Zygomatic bone
10 | ph37 | Maxilla
11 | ph37 | Mandible
12 | ph72 | Coronal suture
13 | ph72 | Squamosal suture
14 | ph37 | Lambdoid suture
15 | ph37 | External acoustic meatus
16 | - | Nasolacrimal canal
17 | ph12 | Infraorbital foramen
18 | ph37 | Mental foramen
19 | orbit-above | Foramen caecum of the skull
20 | skull-inside | Foramen rotundum
21 | skull-inside | Foramen ovale
22 | skull-inside | Foramen spinosum
23 | skull-inside | Foramen lacerum
24 | ear | Cochlea
25 | ear | Vestibule and semicircular canals
26 | face | Frontalis (occipitofrontalis)
27 | face-side | Occipital belly of occipitofrontalis
28 | parotid | Orbital part of orbicularis oculi muscle
29 | face | Palpebral part of orbicularis oculi muscle
30 | face | Nasalis muscle
31 | face | Levator labii superioris alaeque nasi muscle
32 | face | Levator labii superioris muscle
33 | face | Zygomaticus minor muscle
34 | parotid | Zygomaticus major muscle
35 | ph37 | Orbicularis oris muscle
36 | face | Depressor anguli oris muscle
37 | face | Depressor labii inferioris muscle
38 | ph37 | Buccinator muscle
39 | face-side | Risorius
40 | ph37 | Temporalis muscle
41 | parotid | Masseter muscle
42 | - | Superior auricular muscle
43 | - | Posterior auricular muscle
44 | - | Anterior auricular muscle
45 | neck-front | Sternocleidomastoid
46 | neck-below | Mylohyoid
47 | mouth-floor | Geniohyoid muscle
48 | ph37 | Hyoglossus
49 | neck-below | Digastric (anterior belly)
50 | ph72 | Stylohyoid muscle
51 | neck-front | Sternohyoid
52 | neck-front | Sternothyroid muscle
53 | ph37 | Thyrohyoid muscle
54 | neck-front | Omohyoid muscle
55 | back-muscles | Trapezius
56 | back-deep | Splenius capitis
57 | post-triangle | Levator scapulae muscle
58 | ph80 | Posterior scalene muscle
59 | ph37 | Middle scalene muscle
60 | ph37 | Anterior scalene muscle
61 | ph37 | Common carotid artery
62 | ph37 | External carotid artery
63 | ph37 | Internal carotid artery
64 | ph37 | Superior thyroid artery
65 | ph37 | Superior laryngeal artery
66 | - | Lingual artery
67 | ph37 | Facial artery
68 | ph37 | Occipital artery
69 | ph37 | Angular artery
70 | ph37 | Supratrochlear artery
71 | ph37 | Superficial temporal artery
72 | face-vessels | Transverse facial artery
73 | ph37 | Subclavian artery
74 | great-vessels | Subclavian vein
75 | jugular | Internal jugular vein
76 | post-triangle | External jugular vein
77 | face-vessels | Retromandibular vein
78 | dural | Superior sagittal sinus
79 | dural | Transverse sinus
80 | ph40 | Dura mater
81 | - | Granular foveolae of arachnoid granulations
82 | - | Groove for the middle meningeal artery
83 | pituitary | Pituitary gland
84 | parotid | Parotid gland
85 | mouth-floor | Submandibular gland
86 | ph37 | Thyroid gland
@ Eye
1 | orbit-side | Eyeball and sclera
2 | orbit-above | Medial rectus
3 | orbit-above | Optic nerve
4 | ph37 | Lacrimal gland
5 | tears | Lacrimal sac
6 | lacrimal-drain | Lacrimal canaliculi
@ Brain surface
A | brain-side | Cerebrum
B | brainstem-front | Pons
C | brain-side | Cerebellum
D | ph73 | Medulla oblongata
E | ph40 | Frontal lobe
F | brain-side | Parietal lobe
G | ph39 | Occipital lobe
H | ph73 | Temporal lobe
J | - | Pia mater
K | - | Arachnoid granulations
L | ph40 | Dura mater
M | ph40 | Falx cerebri
N | dural | Superior sagittal sinus
@ Brain cut
1 | brain-side | Lateral sulcus
2 | basal-ganglia | Hippocampus
3 | basal-ganglia | Caudate nucleus
4 | thalamus | Thalamus
5 | head-section | Corpus callosum
6 | ph73 | Fornix
7 | ph73 | Anterior commissure
8 | ph73 | Posterior commissure
9 | ph73 | Interthalamic adhesion
10 | ph73 | Hypothalamus
11 | ph73 | Cerebral aqueduct
12 | pituitary | Midbrain
13 | ventricles | Fourth ventricle
14 | ph73 | Arbor vitae
15 | brain-below | Olfactory bulb (CN I)
16 | orbit-above | Optic nerve
17 | ph73 | Oculomotor nerve (CN III)
18 | brainstem-front | Trochlear nerve (CN IV)
19 | brainstem-front | Trigeminal nerve
20 | ph0 | Abducens nerve (CN VI)
21 | ph0 | Facial nerve (CN VII)
22 | brainstem-front | Vestibulocochlear nerve
23 | ph0 | Glossopharyngeal nerve (CN IX)
24 | post-triangle | Accessory nerve
25 | carotids | Vagus nerve
26 | mouth-floor | Hypoglossal nerve

= headandneck | Half head and neck | BS9 | head | -
@ Bones
A | skull-side | Parietal bone
B | ph72 | Frontal bone
C | tears | Nasal bone
D | septum | Ethmoid bone
E | ph72 | Sphenoid bone
F | pharynx-back | Occipital bone
G | ph72 | Maxilla
H | ph72 | Hard palate
I | ph72 | Mandible
K | ph62 | Hyoid bone
L | atlas-axis | Atlas (C1)
M | atlas-axis | Axis (C2)
a | ph7 | Frontal sinus
b | pituitary | Sphenoidal sinus
@ Brain
A | brain-side | Cerebrum
B | thalamus | Thalamus
C | pituitary | Midbrain
D | brainstem-front | Pons
E | ph73 | Medulla oblongata
@ Midline
1 | dural | Superior sagittal sinus
2 | dural | Tentorium cerebelli
3a | brain-mid | Body of the corpus callosum
3b | ph73 | Genu of corpus callosum
3c | ph73 | Splenium of corpus callosum
4 | ph73 | Anterior commissure
5 | ph73 | Interthalamic adhesion
6 | ph73 | Posterior commissure
7 | ph73 | Body of the fornix
8 | ph38 | Septum pellucidum
9 | ph73 | Medial thalamus
10 | brain-mid | Pineal gland
11 | pituitary | Pituitary gland
12 | ph73 | Mammillary body
13 | ph73 | Tectum of midbrain
14 | ph73 | Superior (anterior) medullary velum
15 | brain-side | Cerebellum
16 | brainstem-front | Pons
17 | orbit-above | Optic nerve
18 | ventricles | Third ventricle
19 | ventricles | Fourth ventricle
20 | ph73 | Cerebral aqueduct
21 | ph73 | Interventricular foramen
22 | spinal-nerve | Spinal cord
23 | ph62 | Larynx
@ Muscles
24 | face | Frontalis (occipitofrontalis)
25 | face-side | Occipital belly of occipitofrontalis
26 | parotid | Orbicularis oculi muscle
27 | face | Palpebral part of orbicularis oculi muscle
28 | face | Nasalis muscle
29 | face | Levator labii superioris alaeque nasi muscle
30 | face | Levator labii superioris muscle
31 | face | Zygomaticus minor muscle
32 | face | Orbicularis oris
33 | parotid | Zygomaticus major muscle
34 | face | Depressor anguli oris muscle
35 | face | Buccinator
36 | face-side | Risorius
37 | face | Mentalis muscle
38 | face | Depressor labii inferioris muscle
39 | parotid | Masseter muscle
40 | - | Posterior auricular muscle
41 | - | Anterior auricular muscle
42 | - | Superior auricular muscle
43 | neck-front | Sternocleidomastoid
44 | neck-below | Digastric (anterior belly)
45 | ph72 | Stylohyoid muscle
46 | neck-below | Mylohyoid
47 | neck-front | Sternohyoid
48 | neck-front | Sternothyroid muscle
49 | ph37 | Thyrohyoid muscle
50 | neck-front | Omohyoid muscle
51 | larynx-front | Cricothyroid
52 | back-muscles | Trapezius
53 | back-deep | Splenius capitis
54 | post-triangle | Levator scapulae muscle
55 | ph80 | Posterior scalene muscle
56 | post-triangle | Scalenus medius
57 | ph80 | Anterior scalene muscle
@ Vessels and nerves
58 | carotids | Common carotid artery
58a | carotids | External carotid artery
58b | carotids | Internal carotid artery
59 | ph72 | Superior thyroid artery
60 | - | Lingual artery
61 | parotid | Facial artery
62 | face-vessels | Transverse facial artery
63 | parotid | Superficial temporal artery
64 | - | Posterior auricular artery
65 | carotids | Occipital artery
66 | facial-nerve | Facial nerve at the parotid gland
67 | - | Anterior auricular nerve
68 | facial-nerve | Zygomatic branch of the facial nerve
69 | facial-nerve | Buccal branch of the facial nerve
70 | facial-nerve | Marginal mandibular branch of the facial nerve
71 | - | Posterior auricular nerve
72 | - | Great auricular nerve
73 | - | Lesser occipital nerve
74 | - | Greater occipital nerve
75 | - | Transverse cervical nerve
76 | - | Supraclavicular nerve
77 | post-triangle | Accessory nerve
78 | ph72 | External ear
79 | parotid | Parotid gland
80 | ph37 | Zygomatic bone
81 | ph62 | Hyoid bone

= heart | Heart | HS5 | thorax | heart
A | ph42 | Apex of the heart
B | ph43 | Interventricular septum
I | heart-front | Right atrium
II | ph44 | Left atrium
III | ph43 | Right ventricle
IV | ph43 | Left ventricle
a | ph43 | Right auricle
b | ph42 | Left auricle
c | ph42 | Superior vena cava
d | diaphragm | Inferior vena cava
e | ph43 | Tricuspid valve
f | ph43 | Pulmonary trunk
g | ph44 | Pulmonary veins
h | ph41 | Mitral valve (left atrioventricular orifice)
i | ph43 | Aorta
k | ph43 | Semilunar valves
1 | ph43 | Chordae tendineae
2 | ph43 | Papillary muscles
3 | ph42 | Ascending aorta
4 | heart-front | Right coronary artery
5 | ph44 | Left coronary artery
6 | heart-back | Coronary sinus
7 | ph42 | Arch of the aorta

= hipjoint | Hip joint | NS20 | lower | -
1 | pelvis-female | Ilium
1b | pelvis-female-bones | Pubis
1c | pelvis-female | Ischium
2 | femur-back | Femur
2d | hip-capsule | Head of femur
2e | femur-back | Greater trochanter
2f | femur-back | Lesser trochanter
3 | hip-front | Iliofemoral ligament
4 | hip-capsule | Ischiofemoral ligament
5 | hip-front | Pubofemoral ligament
6 | hip-socket | Acetabular labrum
7 | hip-ring | Orbicular zone of the fibrous joint capsule
8 | hip-socket | Ligament of the head of the femur
9 | hip-front | Obturator membrane

= innerear | Inner ear | DS17 | head | -
1 | ear | Tympanic membrane
2 | ear-outer | Tympanic ring (bony)
3 | ear | Malleus
3a | ear | Head of malleus
3b | ear | Handle of malleus
3c | ear | Neck of malleus
4 | ear | Incus
4a | ossicles | Short limb of incus
4b | ear | Long limb of incus
5 | ear | Stapes
5a | stapes | Head of stapes
5b | stapes | Crus of stapes
5c | ear | Base of stapes
6 | ear | Lenticular process of incus
7 | - | Tensor tympani muscle
8 | labyrinth | Vestibule of the inner ear
9 | ear | Oval window
10 | - | Round window
11 | labyrinth | Lateral semicircular canal
11a | labyrinth | Ampulla of the lateral semicircular canal
12 | labyrinth | Anterior semicircular canal
12b | labyrinth | Ampulla of the anterior semicircular canal
13 | labyrinth | Posterior semicircular canal
13c | labyrinth | Ampulla of the posterior semicircular canal
14 | ear | Cochlea
15 | ear | Cochlear nerve
16 | - | Scala tympani
17 | - | Scala vestibuli
18 | - | Cochlear duct
19 | - | Spiral organ (of Corti)

= kidney | Kidney | LS5 | abdomen | kidney
A | ph45 | Renal medulla
B | ph45 | Renal cortex
1 | ph45 | Renal vein
2 | ph45 | Renal artery
3 | ph45 | Ureter
4 | ph45 | Renal pelvis
5 | ph45 | Minor calyx
6 | ph45 | Renal papilla and papillary ducts
7 | ph45 | Renal pyramid
13 | ph45 | Interlobular artery
16 | ph45 | Arcuate artery
17 | ph45 | Interlobular vein
18 | ph45 | Arcuate vein
19 | ph45 | Renal papilla and papillary ducts

= knee | Knee joint | NS19 | lower | knee
1 | ph47 | Femur
2 | ph47 | Patella
3 | ph46 | Tibia
4 | ph47 | Patellar ligament
5 | ph48 | Medial meniscus
6 | ph49 | Medial (tibial) collateral ligament
7 | ph46 | Lateral (fibular) collateral ligament
8 | ph47 | Anterior cruciate ligament
9 | ph48 | Posterior cruciate ligament
10 | ph46 | Interosseous membrane
11 | ph46 | Anterior ligament of the head of the fibula
12 | ph48 | Posterior meniscofemoral ligament
13 | ph46 | Lateral meniscus

= larynx | Larynx | GS7 | head | -
1 | larynx-front | Body of hyoid bone
1a | larynx-front | Body of hyoid bone
1b | larynx-front | Greater cornu of hyoid bone
1c | larynx-front | Lesser cornu of hyoid bone
2 | ph50 | Thyroid cartilage
2d | ph50 | Superior cornu of thyroid cartilage
2e | ph50 | Inferior cornu of thyroid cartilage
3 | ph50 | Cricoid cartilage
4 | ph50 | Arytenoid cartilage
5 | ph50 | Corniculate cartilage
6 | ph50 | Cuneiform cartilage
7 | ph50 | Tracheal cartilage
8 | larynx-front | Median thyrohyoid ligament
9 | ph72 | Lateral part of the thyrohyoid membrane
10 | ph50 | Cricothyroid joint capsule
11 | larynx-front | Median cricothyroid ligament (membrane)
12 | ph50 | Cricotracheal ligament
13 | ph50 | Annular ligament of trachea
14 | ph50 | Trachealis muscle
15 | ph37 | Thyrohyoid muscle
16 | larynx-front | Cricothyroid
16a | - | Pars recta of cricothyroid muscle
16b | larynx-front | Pars obliqua of cricothyroid muscle
17 | ph50 | Posterior cricoarytenoid muscle
18 | ph50 | Transverse arytenoid muscle
19 | ph50 | Oblique arytenoid muscle
20 | larynx-back | Lateral cricoarytenoid muscle
21 | larynx-back | Aryepiglottic muscle
22 | larynx-back | Thyroarytenoid muscle
22a | - | Deep part of thyroarytenoid muscle
22b | larynx-back | External part of thyroarytenoid muscle
23 | larynx-inside | Thyroepiglottic muscle
24 | ph72 | Superior thyroid artery
25 | ph37 | Superior laryngeal artery
26 | - | Superior laryngeal nerve
27 | ph50 | Recurrent laryngeal nerve
28 | ph68 | Epiglottic cartilage
29 | - | Hyoepiglottic ligament
30 | - | Thyroepiglottic ligament
31 | - | Laryngeal ventricle
32 | - | Vestibular fold
33 | - | Vocal fold
34 | - | Mucosa of trachea
35 | - | Epiglottic vallecula
36 | ph50 | Piriform recess
37 | pharynx-back | Stylopharyngeus
38 | - | Pharyngoepiglottic fold
39 | ph50 | Aryepiglottic fold
40 | - | Vocalis muscle

= larynxandairway | Larynx and airway | GS5 | head | -
1 | larynx-front | Body of hyoid bone
1a | larynx-front | Body of hyoid bone
1b | larynx-front | Greater cornu of hyoid bone
1c | larynx-front | Lesser cornu of hyoid bone
2 | larynx-front | Thyroid cartilage
2d | ph50 | Superior cornu of thyroid cartilage
2e | ph50 | Inferior cornu of thyroid cartilage
3 | larynx-front | Cricoid cartilage
4 | ph50 | Arytenoid cartilage
5 | ph50 | Corniculate cartilage
6 | ph50 | Cuneiform cartilage
7 | larynx-front | Tracheal cartilage
8 | larynx-front | Median thyrohyoid ligament
9 | ph72 | Lateral part of the thyrohyoid membrane
10 | ph50 | Cricothyroid joint capsule
11 | larynx-front | Median cricothyroid ligament (membrane)
12 | ph62 | Cricotracheal ligament
13 | ph50 | Annular ligament of trachea
14 | ph50 | Trachealis muscle
15 | ph37 | Thyrohyoid muscle
16 | larynx-front | Cricothyroid
16a | - | Pars recta of cricothyroid muscle
16b | larynx-front | Pars obliqua of cricothyroid muscle
17 | larynx-back | Posterior crico-arytenoid
18 | larynx-back | Transverse arytenoid
19 | ph50 | Oblique arytenoid muscle
20 | larynx-back | Lateral cricoarytenoid muscle
21 | larynx-back | Aryepiglottic muscle
22 | larynx-back | Thyroarytenoid muscle
22a | - | Deep part of thyroarytenoid muscle
22b | larynx-back | External part of thyroarytenoid muscle
23 | larynx-inside | Thyroepiglottic muscle
24 | ph72 | Superior thyroid artery
25 | ph37 | Superior laryngeal artery
26 | - | Superior laryngeal nerve
27 | ph79 | Recurrent laryngeal nerve
28 | ph68 | Epiglottic cartilage
29 | - | Hyoepiglottic ligament
30 | - | Thyroepiglottic ligament
31 | - | Laryngeal ventricle
32 | - | Vestibular fold
33 | - | Vocal fold
34 | - | Mucosa of trachea
35 | - | Epiglottic vallecula
36 | ph50 | Piriform recess
37 | pharynx-back | Stylopharyngeus
38 | - | Pharyngoepiglottic fold
39 | ph50 | Aryepiglottic fold
40 | - | Vocalis muscle
A | bronchi | Right main bronchus
B | bronchi | Left main bronchus

= larynxandtongue | Larynx and tongue | GS4 | head | larynx
@ Larynx
1a | larynx-front | Body of hyoid bone
1b | larynx-front | Greater cornu of hyoid bone
1c | larynx-front | Lesser cornu of hyoid bone
2 | ph50 | Thyroid cartilage
2d | ph50 | Superior cornu of thyroid cartilage
2e | ph50 | Inferior cornu of thyroid cartilage
3 | ph50 | Cricoid cartilage
4 | ph50 | Arytenoid cartilage
5 | ph50 | Corniculate cartilage
6 | ph50 | Cuneiform cartilage
7 | ph50 | Tracheal cartilage
8 | larynx-front | Thyrohyoid ligament
9 | larynx-front | Thyrohyoid membrane
10 | ph50 | Cricothyroid joint capsule
11 | larynx-front | Cricothyroid ligament
12 | ph50 | Cricotracheal ligament
13 | ph50 | Annular ligament of trachea
14 | ph50 | Trachealis muscle
also: parathyroid | Membranous posterior wall of the trachea
15 | ph37 | Thyrohyoid muscle
16 | larynx-front | Cricothyroid
17 | ph50 | Posterior cricoarytenoid muscle
18 | ph50 | Transverse arytenoid muscle
19 | ph50 | Oblique arytenoid muscle
20 | ph72 | Superior thyroid artery
21 | ph37 | Superior laryngeal artery
22 | - | Superior laryngeal nerve
23 | larynx-back | Epiglottis
24 | - | Hyoepiglottic ligament
25 | - | Thyroepiglottic ligament
26 | - | Laryngeal ventricle
27 | - | Vestibular fold
28 | - | Vocal fold
29 | - | Vocalis muscle
30 | - | Mucosa of trachea
31 | ph50 | Aryepiglottic fold
32 | ph50 | Piriform recess
@ Tongue
1 | ph72 | Apex of the tongue
2 | mouth-floor | Intrinsic muscles of the tongue
3 | - | Filiform papillae
4 | - | Fungiform papillae
5 | - | Vallate papillae
6 | - | Foramen caecum of the tongue
7 | ph72 | Styloglossus muscle
8 | mouth-floor | Hyoglossus
9 | mouth-floor | Geniohyoid muscle
10 | head-section | Genioglossus
11 | ph0 | Glossopharyngeal nerve (CN IX)
12 | mouth-floor | Hypoglossal nerve
13 | infratemporal | Lingual nerve
14 | - | Lingual artery
15 | mouth-floor | Submandibular gland
16 | mouth-floor | Sublingual gland
17 | - | Lingual septum
18 | ph72 | Mandible

= liver | Liver | JS5 | abdomen | -
1 | ph92 | Right lobe of the liver
2 | ph92 | Left lobe of the liver
3 | liver-below | Quadrate lobe of the liver
4 | liver-below | Caudate lobe (segment I)
5 | liver-bare | Fossa for the gallbladder
6 | liver-bare | Left liver fissure
7 | liver-bare | Portal fissure (porta hepatis)
8 | - | Round ligament of the liver
9 | liver-below | Gallbladder
10 | - | Common hepatic duct
11 | - | Left hepatic duct
12 | ph75 | Common bile duct
13 | ph77 | Hepatic artery
14 | ph75 | Portal vein
20 | diaphragm | Inferior vena cava

= lowerlimb | Lower limb | NS10 | lower | lower-limb
1 | ph58 | Psoas major muscle
2 | ph58 | Iliacus muscle
3 | ph55 | Gluteus maximus muscle
4 | ph55 | Gluteus medius muscle
5 | ph59 | Piriformis muscle
6 | gluteal-deep | Obturator internus
7 | gluteal-deep | Gemellus superior muscle
7b | gluteal-deep | Gemellus inferior muscle
8 | ph59 | Quadratus femoris muscle
9 | ph58 | Tensor fasciae latae muscle
10 | ph58 | Sartorius muscle
11 | thigh-front | Quadriceps femoris muscle
11a | ph58 | Rectus femoris
11b | ph58 | Vastus medialis
11c | ph58 | Vastus lateralis
11d | thigh-deep | Vastus intermedius
11e | thigh-front | Common tendon of quadriceps femoris
12 | ph58 | Pectineus muscle
13 | ph58 | Adductor longus muscle
14 | thigh-deep | Adductor magnus
15 | ph58 | Gracilis muscle
16 | ph56 | Semitendinosus muscle
17 | gluteal-superficial | Semimembranosus
18 | ph56 | Long head of biceps femoris muscle
18b | popliteal | Short head of biceps femoris muscle
19 | ph52 | Tibialis anterior muscle
20 | leg-front | Extensor hallucis longus
21 | ph52 | Extensor digitorum longus muscle
22 | ph52 | Fibularis (peroneus) longus
23 | ph52 | Fibularis (peroneus) brevis
24 | calf | Triceps surae
24a | ph61 | Medial head of gastrocnemius muscle
24b | ph60 | Lateral head of gastrocnemius muscle
24c | ph61 | Soleus muscle
24d | ph57 | Calcaneal (Achilles) tendon
25 | calf | Plantaris muscle
26 | ph51 | Popliteus muscle
27 | ph51 | Flexor digitorum longus muscle
28 | ph51 | Tibialis posterior muscle
29 | ph51 | Flexor hallucis longus muscle
30 | ph52 | Extensor hallucis brevis muscle
31 | ph52 | Extensor digitorum brevis muscle
32 | ph61 | Abductor hallucis muscle
33 | sole-3 | Medial head of flexor hallucis brevis
34 | ph57 | Abductor digiti minimi muscle
35 | sole-1 | Flexor digiti minimi muscle
36 | sole-1 | Flexor digitorum brevis
37 | sole-2 | Lumbricals of the foot
38 | foot-dorsum | Dorsal interossei of the foot
39 | ph58 | Common iliac artery
39a | ph20 | External iliac vein
40 | pelvic-arteries | Internal iliac artery
41 | pelvic-arteries | Obturator artery
42 | ph59 | Superior gluteal artery
43 | pelvic-arteries | Inferior gluteal artery
44 | pelvic-arteries | Internal pudendal artery
45 | ph58 | Femoral artery
46 | femoral-triangle | Profunda femoris artery
47 | femoral-triangle | Lateral circumflex femoral artery
48 | femoral-triangle | Ascending branch of lateral circumflex femoral artery
49 | hip-back-vessels | Medial circumflex femoral artery
50 | femoral-triangle | Perforating artery from profunda femoris artery
51 | ph51 | Popliteal artery
52 | ph51 | Superior lateral genicular artery
53 | knee-arteries | Superior medial genicular artery
54 | ph51 | Inferior lateral genicular artery
55 | ph51 | Inferior medial genicular artery
56 | ph51 | Posterior tibial artery
57 | ph51 | Anterior tibial artery
58 | ph51 | Fibular (peroneal) artery
59 | ph58 | Femoral nerve
60 | femoral-triangle | Saphenous nerve
61 | post-wall | Obturator nerve
62 | ph58 | Sacral plexus
63 | ph59 | Sciatic nerve
64 | ph51 | Tibial nerve
65 | ph51 | Common fibular (peroneal) nerve
66 | ph54 | Deep fibular (peroneal) nerve
67 | ph52 | Superficial fibular (peroneal) nerve
68 | ph17 | Fifth lumbar vertebra
69 | pelvis-female-bones | Sacrum
70 | ph70 | Coccyx
71 | ph55 | Iliac crest
72 | ph58 | Anterior superior iliac spine (ASIS)
73 | ph58 | Pubis
74 | ph14 | Pubic symphysis
75 | gluteal | Ischial spine
76 | hip-bone | Ischial tuberosity
77 | ph55 | Greater trochanter
78 | femur-back | Lesser trochanter
79 | femur-back | Femur
80 | ph53 | Medial epicondyle of the femur
81 | ph51 | Lateral epicondyle of the femur
82 | ph53 | Patella
83 | ph53 | Tibia
84 | ph61 | Medial malleolus
85 | ph51 | Head of fibula
86 | ph54 | Fibula
87 | ph52 | Lateral malleolus
88 | ph57 | Calcaneus
89 | ph53 | Navicular
90 | ph61 | First metatarsal
91 | ph57 | Fifth metatarsal

= malerepro | Male pelvis, cut in the midline | MS2 | pelvis | male-midline
1 | ph69 | Pubis
2 | ph70 | Sacrum
3 | ph70 | Coccyx
4 | ph69 | Urinary bladder
a | ph71 | Apex of the bladder
b | ph71 | Urinary fundus
c | ph69 | Muscular layer
d | ph71 | Mucous coat
e | ph71 | Ureteral orifice
f | ph71 | Trigone of the bladder
5 | ph69 | Prostate
6 | ph71 | Prostatic part of the urethra
6a | ph71 | Urethral crest
7 | ph70 | Seminal vesicles
8 | ph71 | Ductus deferens
9 | ph70 | Ureter
10 | ph71 | Corpus spongiosum
11 | ph69 | Penis
12 | ph69 | Glans penis
13 | ph69 | External urethral orifice
14 | ph71 | Ischiocavernosus muscle
15 | ph69 | Testis
15a | ph69 | Superior end of testis
15b | ph69 | Inferior end of testis
16 | ph69 | Epididymis
16a | ph69 | Head of the epididymis
17 | ph69 | Pampiniform plexus
18 | ph69 | Testicular artery
19 | - | Cremaster muscle
20 | ph71 | Rectum
21 | ph70 | Common iliac artery
22 | ph17 | Common iliac vein
23 | ph71 | Peritoneum
24 | ph69 | Inguinal ligament
25 | ph69 | Pectineal part of the inguinal ligament
26 | femoral-triangle | Femoral canal
27 | groin-gap | Vascular lacuna
28 | - | Interfoveolar ligament

= nasalcavities | Nose and nasal cavity | FS3 | head | -
a | ph7 | Frontal sinus
b | skull-inside | Crista galli
c | skull-inside | Cribriform plate
d | ph72 | Superior nasal concha
e | ph72 | Middle nasal concha
f | - | Uncinate process
g | - | Ethmoid bulla
h | - | Opening of ethmoid sinus
i | orbit-above | Opening of the frontal sinus
k | ph9 | Maxillary sinus
l | ph72 | Inferior nasal concha
m | lacrimal-drain | Opening of the nasolacrimal duct
n | - | Sphenopalatine foramen
o | palate | Greater palatine foramen
p | pituitary | Sphenoidal sinus
1 | ph72 | Frontal bone
2 | septum | Ethmoid bone
3 | head-section | Inferior nasal concha
4 | tears | Lacrimal bone
5 | tears | Nasal bone
6 | ph72 | Maxilla
7 | septum | Palatine bone
8 | ph72 | Sphenoid bone
9 | nose-side | Lateral nasal cartilage
11 | ph72 | Superior nasal concha
12 | ph72 | Middle nasal concha
13 | head-section | Inferior nasal concha
14 | ph72 | Superior nasal meatus
15 | ph72 | Middle nasal meatus
16 | ph72 | Inferior nasal meatus
17 | ear-tube | Opening of the auditory tube in the nasopharynx
18 | - | Pharyngeal recess
19 | ph72 | Hard palate
20 | head-section | Soft palate
21 | ph72 | Nasal vestibule
22 | ph72 | Pharyngeal tonsil
23 | - | Palatine tonsil
24 | brain-below | Olfactory bulb (CN I)
46 | septum | Nasal septum
47 | septum | Vomer
48 | septum | Perpendicular plate of ethmoid bone
49 | septum | Septal cartilage

= pancreas | Pancreas, duodenum and spleen | JS11 | abdomen | pancreas
A | ph74 | Pancreas
B | ph74 | Spleen
C | ph74 | Duodenum
1 | ph74 | Main pancreatic duct
2 | ph74 | Accessory pancreatic duct
3 | ph75 | Common bile duct
4 | ph74 | Longitudinal fold of the duodenum
5 | ph75 | Portal vein
6 | ph75 | Splenic vein
7 | ph74 | Superior mesenteric vein
8 | ph76 | Coeliac trunk
9 | ph77 | Hepatic artery
10 | ph76 | Splenic artery
11 | ph76 | Left gastric artery
12 | ph74 | Gastroduodenal artery
13 | ph74 | Superior mesenteric artery
14 | ph74 | Inferior pancreaticoduodenal artery

= rotatorcuff | Shoulder bones with muscle attachments | QS55/6 | upper | -
1 | cuff-front | Attachment of sternocleidomastoid
2 | cuff-front | Attachment of pectoralis major
3 | cuff-front | Attachment of deltoid
4 | cuff-back | Attachment of trapezius
5 | clavicle-below | Attachment of sternohyoid
6 | clavicle-below | Attachment of subclavius
7 | cuff-back | Attachment of supraspinatus
8 | cuff-back | Attachment of infraspinatus
9 | cuff-side | Attachment of biceps brachii
10 | cuff-side | Attachment of coracobrachialis
11 | cuff-side | Attachment of triceps brachii
12 | cuff-back | Attachment of teres minor
13 | cuff-back | Attachment of teres major
14 | cuff-front | Attachment of pectoralis minor
15 | cuff-front | Attachment of omohyoid
16 | cuff-back | Attachment of levator scapulae
17 | cuff-back | Attachment of rhomboid minor
18 | cuff-back | Attachment of rhomboid major
19 | cuff-front | Attachment of subscapularis
20 | cuff-front | Attachment of serratus anterior
21 | cuff-back | Attachment of latissimus dorsi

= stomach | Stomach | JS4 | abdomen | stomach
1 | ph78 | Cardiac orifice
2 | ph78 | Fundus
3 | ph78 | Lesser curvature
4 | ph78 | Greater curvature
5 | ph78 | Pylorus
6 | ph78 | Tunica muscularis
7 | ph78 | Longitudinal muscle fibres
8 | ph78 | Circular muscular fibres
9 | ph78 | Oblique muscular fibres
10 | ph78 | Peritoneum
11 | coeliac | Left gastric artery
12 | - | Right gastric artery
13 | - | Left gastroepiploic artery
14 | - | Right gastroepiploic artery
15 | ph78 | Left vagus nerve
16 | - | Right vagus nerve
17 | - | Gastric mucous membrane
18 | - | Gastric folds (rugae)
19 | - | Submucosa
20 | - | Enlarged microscopic gastric glands

= thoraxlarynx | Lungs, heart and larynx | MH9 | thorax | chest-larynx
A | ph62 | Larynx
B | ph63 | Thyroid gland
C | ph62 | Trachea
D | ph64 | Oesophagus
E | ph63 | Lung
F | ph63 | Heart
G | ph64 | Diaphragm
1 | ph62 | Hyoid bone
2 | ph62 | Thyroid cartilage
3 | ph62 | Cricoid cartilage
4 | ph68 | Epiglottic cartilage
5 | ph50 | Corniculate cartilage
6 | ph64 | Right main bronchus
7 | ph64 | Left main bronchus
8 | ph64 | Carina of the trachea
9 | ph62 | Cricotracheal ligament
10 | ph64 | Aorta
11 | ph63 | Upper lobe of right lung
12 | ph63 | Middle lobe of right lung
13 | ph63 | Lower lobe of right lung
14 | ph63 | Upper lobe of left lung
15 | ph63 | Lower lobe of left lung
16 | ph66 | Right atrium
17 | ph67 | Left atrium
18 | ph65 | Right auricle
19 | ph65 | Left auricle
20 | ph66 | Right ventricle
21 | ph67 | Left ventricle
22 | ph65 | Superior vena cava
23 | diaphragm | Inferior vena cava
24 | ph65 | Pulmonary trunk
25 | ph66 | Tricuspid valve (right atrioventricular orifice)
26 | ph66 | Pulmonary valve
27 | ph64 | Pulmonary vein
28 | ph67 | Mitral valve
29 | ph41 | Aortic valve
30 | ph65 | Right coronary artery
31 | coronaries | Circumflex artery
32 | ph62 | Brachiocephalic trunk
33 | ph62 | Right internal jugular vein

= upperlimb | Upper limb | NS15 | upper | upper-limb
1 | ph95 | Supraspinatus muscle
2 | ph95 | Infraspinatus muscle
3 | ph95 | Teres major muscle
4 | ph95 | Teres minor muscle
5 | ph98 | Latissimus dorsi muscle
6 | ph98 | Subscapularis muscle
7 | ph95 | Deltoid muscle
8 | ph99 | Pectoralis major muscle
9 | ph104 | Biceps brachii muscle
10 | ph101 | Brachialis
11 | ph101 | Triceps brachii muscle
12 | ph96 | Pronator teres
13 | ph96 | Flexor carpi radialis
14 | ph96 | Palmaris longus
15 | ph97 | Flexor carpi ulnaris muscle
16 | ph94 | Extensor carpi ulnaris
17 | ph94 | Extensor digitorum muscle
18 | ph94 | Extensor carpi radialis brevis muscle
19 | ph94 | Extensor carpi radialis longus muscle
20 | ph96 | Brachioradialis
21 | ph94 | Tendon of extensor pollicis longus
22 | ph94 | Extensor pollicis brevis muscle
23 | ph94 | Abductor pollicis longus muscle
24 | ph100 | Flexor digitorum superficialis
25 | ph100 | Supinator
26 | ph93 | Palmar carpal ligament
27 | ph94 | Extensor retinaculum
28 | ph93 | Flexor pollicis brevis muscle
29 | ph93 | Abductor pollicis brevis muscle
30 | ph103 | Adductor pollicis muscle
31 | ph103 | Opponens pollicis muscle
32 | ph97 | Opponens digiti minimi
33 | ph93 | Flexor digiti minimi
34 | ph97 | Abductor digiti minimi muscle
35 | ph93 | Lumbrical
36 | ph97 | Dorsal interossei of the hand
37 | ph93 | Flexor retinaculum
38 | ph93 | A1 annular pulley and fibrous digital sheath
39 | ph93 | Cruciform ligaments
40 | ph93 | A3 annular pulley
41 | ph103 | Tendon of flexor pollicis longus
42 | ph93 | Tendons of flexor digitorum superficialis
43 | ph93 | Tendons of flexor digitorum profundus
44 | ph93 | Chiasma tendinum of flexor digitorum superficialis tendon
45 | ph98 | Axillary artery
46 | axilla-arteries | Subscapular artery
47 | ph98 | Circumflex scapular artery
48 | axilla-arteries | Posterior circumflex humeral artery
49 | ph96 | Brachial artery
50 | shoulder-back-deep | Profunda brachii artery
51 | - | Deltoid branch
52 | elbow-arteries | Middle (medial) collateral artery
53 | elbow-arteries | Radial collateral artery
54 | elbow-arteries | Superior ulnar collateral artery
55 | ph93 | Radial artery
56 | ph103 | Superficial branch of radial artery
57 | ph94 | Dorsal carpal arch
58 | hand-back-arteries | Dorsal metacarpal arteries
59 | ph93 | Ulnar artery
60 | forearm-interosseous | Common interosseous artery
61 | - | Posterior interosseous artery
62 | - | Anterior interosseous artery
63 | ph93 | Superficial palmar arch
64 | ph103 | Palmar digital artery
65 | ph103 | Proper palmar digital artery
66 | hand-back-arteries | Dorsal digital arteries of the hand
67 | ph98 | Brachial plexus
68 | shoulder-back-deep | Axillary nerve
69 | plexus-front | Medial cutaneous nerve of the forearm
70 | plexus-front | Musculocutaneous nerve
71 | ph96 | Median nerve
72 | forearm-front-deep | Anterior interosseous nerve
73 | ph93 | Common palmar digital nerves of the median nerve
74 | ph93 | Ulnar nerve
75 | ph93 | Ulnar nerve
76 | ph97 | Dorsal branch of ulnar nerve
77 | ph93 | Deep branch of ulnar nerve
78 | ph93 | Superficial branch of ulnar nerve
79 | ph103 | Common palmar digital nerve of the ulnar nerve
80 | ph100 | Radial nerve
81 | ph100 | Superficial branch of the radial nerve
82 | ph98 | Scapula
83 | ph95 | Spine of scapula
84 | ph99 | Coracoid process
85 | ph99 | Clavicle
86 | ph99 | Humerus
87 | humerus-back | Medial epicondyle
88 | ph97 | Lateral epicondyle of the humerus
89 | ph97 | Olecranon
90 | ph97 | Ulna
91 | ph100 | Radius
92 | ph97 | Pisiform bone
93 | ph94 | Carpal bones
94 | carpals | 2nd metacarpal bone
95 | ph93 | Phalanges

= urinarysystem | Urinary system | LS3/1 | abdomen | urinary
1 | ph105 | Kidney
2 | ph105 | Ureter
3 | ph106 | Urinary bladder
4 | ph106 | Urethra
6 | ph106 | Detrusor muscle
7 | ph106 | Internal urethral orifice
8 | ph105 | Cut face of the kidney
8a | ph105 | Renal cortex
8b | ph105 | Cortical column
8c | ph105 | Renal pelvis
8d | ph105 | Fat in the renal sinus
8e | ph105 | Branch of the renal artery
8f | ph105 | Minor calyx
8g | ph105 | Renal pyramid
9 | ph105 | Suprarenal gland
10 | ph105 | Abdominal aorta
11 | ph105 | Inferior vena cava
12 | ph105 | Left renal artery
13 | ph105 | Right renal vein
14 | ph106 | Ureteric orifice
15 | ph106 | Trigone of the bladder

also: biliary | Bile duct
also: bladder-open | Trigone
also: breast-inside | Glandular lobe
also: calf | Gastrocnemius
also: carpals | Hamate
also: carpals | Lunate
also: carpals | Scaphoid
also: carpals | Trapezium
also: coeliac | Common hepatic artery
also: ear | Auditory tube
also: forearm-front-deep | Flexor digitorum profundus
also: forearm-front-deep | Flexor pollicis longus
also: gluteal-superficial | Biceps femoris (long head)
also: hand-back | Dorsal interossei
also: heart-back | Left inferior pulmonary vein
also: knee-front | Fibular (lateral) collateral ligament
also: knee-front | Tibial (medial) collateral ligament
also: lungs-front | Superior (upper) lobe of the left lung
also: mediastinum-post | Descending thoracic aorta
also: pelvis-female | Posterior fornix (top of the vagina)
also: pituitary | Mamillary body
also: portal | Hepatic portal vein
also: septum | Septal cartilage of the nose
also: shoulder-back | Long head of triceps
also: shoulder-ligaments | Coracoclavicular ligament (trapezoid part)
also: uterus-back | Cervix
