# Organs and areas

Which organ or area each spotter structure belongs to, and what type of structure it is, for the "Organs and areas" and
"Structures" choices in the spotter builder.

- `## region | name` starts a region (the ids in stations.md) and `= id | name` an area in it.
- Then one line for each type: `m` muscles and tendons, `n` nerves, `a` arteries, `v` veins, `b` bones and cartilage,
  `j` joints, ligaments and membranes (fascia, peritoneum, meninges), `o` organs and their parts. Names are split by ` | `.
- Use the structure's name as pinned; a final " muscle" is ignored. A structure can be in more than one area, but has one
  type. `[upper]` after a name means only where the picture is in that region, for names that mean two things.
- `+ title | area, area` puts a "put in order" question in these areas instead of its pinned structure's. The title is the one the app shows.
- `## same` has the names that are one structure in the "Structures" list: `name shown = other name | other name`. "Attachment of" and
  "Tendon of" a muscle count as the muscle without being listed.
- `build.py` lists any structure that has questions but no area, and any line here that matches nothing.

## upper | Upper limb
= shoulder | Shoulder and rotator cuff
m: Attachment of deltoid | Attachment of infraspinatus | Attachment of subscapularis | Attachment of supraspinatus | Attachment of teres major | Attachment of teres minor | Attachment of triceps brachii | Attachment of biceps brachii | Attachment of coracobrachialis | Attachment of omohyoid | Attachment of trapezius | Attachment of pectoralis minor | Deltoid (middle fibres) | Deltoid | Infraspinatus | Subscapularis | Supraspinatus | Teres major | Teres minor | Long head of biceps brachii | Biceps brachii (long head) | Long head of triceps
n: Axillary nerve | Suprascapular nerve
a: Suprascapular artery | Posterior circumflex humeral artery | Circumflex scapular artery | Subscapular artery
b: Acromion | Clavicle | Coracoid process | Greater tubercle of the humerus | Scapula | Spine of scapula | Surgical neck of the humerus | Humerus
j: Capsule of the glenohumeral joint | Conoid part of coracoclavicular ligament | Trapezoid part of coracoclavicular ligament | Coracoclavicular ligament (trapezoid part) | Coraco-acromial ligament | Coracohumeral ligament | Costoclavicular ligament | Glenohumeral ligaments | Subacromial bursa | Subcoracoid bursa | Bursa between the tendons of teres major and latissimus dorsi
= girdle | Pectoral and upper back muscles
m: Attachment of latissimus dorsi | Attachment of levator scapulae | Attachment of pectoralis major | Attachment of pectoralis minor | Attachment of rhomboid major | Attachment of rhomboid minor | Attachment of serratus anterior | Attachment of sternocleidomastoid | Attachment of sternohyoid | Attachment of subclavius | Attachment of trapezius | Latissimus dorsi | Levator scapulae | Pectoralis major | Pectoralis minor | Rhomboid major | Rhomboid minor | Serratus anterior | Subclavius | Trapezius
n: Long thoracic nerve
a: Lateral thoracic artery
j: Pectoral fascia | Thoracolumbar fascia
= axilla | Axilla and brachial plexus
n: Axillary nerve | Brachial plexus | Lower trunk of the brachial plexus | Upper trunk of the brachial plexus | Posterior cord of the brachial plexus | Cervical nerve [upper] | Long thoracic nerve | Musculocutaneous nerve | Median nerve | Ulnar nerve | Radial nerve | Suprascapular nerve
a: Axillary artery | Lateral thoracic artery | Subscapular artery | Posterior circumflex humeral artery | Circumflex scapular artery
= arm | Arm
m: Biceps brachii | Biceps brachii (long head) | Long head of biceps brachii | Brachialis | Coracobrachialis | Triceps brachii | Long head of triceps
n: Musculocutaneous nerve | Median nerve | Ulnar nerve | Radial nerve
a: Brachial artery | Profunda brachii artery | Deltoid branch | Superior ulnar collateral artery | Radial collateral artery | Medial (middle) collateral artery
v: Cephalic vein
b: Humerus | Radial (spiral) groove | Surgical neck of the humerus
= elbow | Elbow and cubital fossa
m: Tendon of biceps brachii | Tendon of biceps brachii at the elbow | Brachialis | Brachioradialis | Pronator teres | Supinator
n: Median nerve | Ulnar nerve | Radial nerve
a: Brachial artery | Superior ulnar collateral artery | Radial collateral artery | Medial (middle) collateral artery
v: Median cubital vein | Cephalic vein
b: Lateral epicondyle of the humerus | Medial epicondyle | Medial epicondyle of the humerus | Olecranon
j: Annular ligament of the radius | Articular capsule | Oblique cord | Radial (lateral) collateral ligament | Ulnar (medial) collateral ligament | Ulnar collateral ligament
= forearm | Forearm
m: Abductor pollicis longus | Brachioradialis | Extensor carpi radialis brevis | Extensor carpi radialis longus | Extensor carpi ulnaris | Extensor digiti minimi | Extensor digitorum | Extensor pollicis brevis | Extensor pollicis longus | Flexor carpi radialis | Flexor carpi ulnaris | Flexor digitorum profundus | Flexor digitorum superficialis | Flexor pollicis longus | Palmaris longus | Pronator quadratus | Pronator teres | Supinator
n: Anterior interosseous nerve | Medial cutaneous nerve of the forearm | Median nerve | Ulnar nerve | Superficial branch of the radial nerve | Dorsal branch of ulnar nerve | Palmar branch of the ulnar nerve
a: Anterior interosseous artery | Common interosseous artery | Posterior interosseous artery | Radial artery | Ulnar artery
v: Cephalic vein
b: Radius | Ulna | Head of the ulna
j: Interosseous membrane [upper] | Oblique cord
= wrist | Wrist
m: Tendon of extensor pollicis longus | Tendon of flexor pollicis longus | Tendon of the extensor digitorum muscle | Tendons of flexor digitorum superficialis | Tendons of flexor digitorum profundus | Extensor pollicis longus | Extensor pollicis brevis | Abductor pollicis longus | Palmaris longus | Flexor carpi radialis | Flexor carpi ulnaris
n: Median nerve | Ulnar nerve | Superficial branch of the radial nerve | Dorsal branch of ulnar nerve
a: Dorsal carpal arch | Radial artery in the anatomical snuffbox | Radial artery | Ulnar artery | Superficial branch of radial artery
b: Carpal bones | Hamate | Lunate | Pisiform | Pisiform bone | Scaphoid | Trapezium | Head of the ulna
j: Extensor retinaculum | Flexor retinaculum | Palmar carpal ligament
= hand | Hand
m: Abductor digiti minimi [upper] | Abductor pollicis brevis | Adductor pollicis | Chiasma tendinum of flexor digitorum superficialis tendon | Dorsal interossei | Dorsal interossei of the hand | Flexor digiti minimi [upper] | Flexor digiti minimi muscle of the hand | Flexor pollicis brevis | Lumbrical | Lumbricals | Lumbricals of the hand | Opponens digiti minimi | Opponens pollicis | Palmar interossei | Tendon of extensor pollicis longus | Tendon of flexor pollicis longus | Tendon of the extensor digitorum muscle | Tendon of the flexor digitorum superficialis muscle | Tendons of flexor digitorum profundus | Tendons of flexor digitorum superficialis
n: Common palmar digital nerve of the ulnar nerve | Common palmar digital nerves of the median nerve | Deep branch of the ulnar nerve | Deep branch of ulnar nerve | Superficial branch of ulnar nerve | Palmar branch of the ulnar nerve | Dorsal branch of ulnar nerve | Superficial branch of the radial nerve | Median nerve | Ulnar nerve
a: 1st dorsal metacarpal artery | Deep palmar arch | Dorsal carpal arch | Dorsal digital artery | Dorsal metacarpal arteries | Palmar digital arteries | Palmar digital artery | Proper palmar digital artery | Superficial palmar arch | Superficial branch of radial artery
b: 2nd metacarpal bone | Phalanges
j: A1 annular pulley and fibrous digital sheath | A3 annular pulley | Annular pulley | Cruciate (cruciform) pulley | Cruciform ligaments

## lower | Lower limb
= hip | Hip joint and hip bone
m: Iliacus | Psoas major
n: Obturator nerve
a: Medial circumflex femoral artery | Lateral circumflex femoral artery | Ascending branch of lateral circumflex femoral artery
b: Acetabulum | Anterior inferior iliac spine | Anterior superior iliac spine | Anterior superior iliac spine (ASIS) | Greater trochanter | Head of femur | Hip bone | Iliac crest | Ilium | Ischial spine | Ischial tuberosity | Ischium | Lesser trochanter | Neck of the femur | Pubis | Femur
j: Acetabular labrum | Iliofemoral ligament | Ischiofemoral ligament | Pubofemoral ligament | Ligament of the head of the femur | Orbicular zone of the fibrous joint capsule | Obturator membrane | Pubic symphysis
= gluteal | Gluteal region
m: Gemellus inferior | Gemellus superior | Gluteus maximus | Gluteus medius | Gluteus minimus | Obturator internus | Piriformis | Quadratus femoris | Tensor fasciae latae
n: Sciatic nerve | Superior gluteal nerve
a: Superior gluteal artery | Inferior gluteal artery
b: Greater trochanter | Ischial tuberosity | Ischial spine
j: Iliotibial tract | Sacrospinous ligament | Sacrotuberous ligament
= thigh | Thigh and femoral triangle
m: Adductor longus | Adductor magnus | Biceps femoris (long head) | Long head of biceps femoris muscle | Short head of biceps femoris muscle | Common tendon of quadriceps femoris | Gracilis | Iliacus | Pectineus | Psoas major | Quadriceps femoris | Rectus femoris | Sartorius | Semimembranosus | Semitendinosus | Tensor fasciae latae | Vastus intermedius | Vastus lateralis | Vastus medialis
n: Femoral nerve | Lateral cutaneous nerve of the thigh | Obturator nerve | Saphenous nerve | Sciatic nerve
a: Femoral artery | Profunda femoris artery | Perforating artery from profunda femoris artery | Lateral circumflex femoral artery | Medial circumflex femoral artery | Ascending branch of lateral circumflex femoral artery
v: Great saphenous vein
b: Femur | Linea aspera | Adductor tubercle
j: Femoral canal | Iliotibial tract | Inguinal ligament
= knee | Knee and popliteal fossa
m: Common tendon of quadriceps femoris | Popliteus | Plantaris | Lateral head of gastrocnemius muscle | Medial head of gastrocnemius muscle | Gastrocnemius | Semimembranosus | Semitendinosus | Sartorius | Gracilis
n: Common fibular (peroneal) nerve | Common fibular nerve | Tibial nerve
a: Popliteal artery | Inferior lateral genicular artery | Inferior medial genicular artery | Superior lateral genicular artery | Superior medial genicular artery
b: Adductor tubercle | Head of fibula | Lateral epicondyle of the femur | Medial epicondyle of the femur | Patella
j: Anterior cruciate ligament | Posterior cruciate ligament | Anterior ligament of the head of the fibula | Fibular (lateral) collateral ligament | Lateral (fibular) collateral ligament | Medial (tibial) collateral ligament | Tibial (medial) collateral ligament | Lateral meniscus | Medial meniscus | Patellar ligament | Posterior meniscofemoral ligament | Iliotibial tract
= leg | Leg
m: Extensor digitorum longus | Extensor hallucis longus | Fibularis (peroneus) brevis | Fibularis (peroneus) longus | Fibularis (peroneus) tertius | Fibularis longus | Flexor digitorum longus | Flexor hallucis longus | Gastrocnemius | Lateral head of gastrocnemius muscle | Medial head of gastrocnemius muscle | Plantaris | Popliteus | Soleus | Tibialis anterior | Tibialis posterior | Triceps surae | Calcaneal (Achilles) tendon
n: Common fibular (peroneal) nerve | Common fibular nerve | Deep fibular (peroneal) nerve | Superficial fibular (peroneal) nerve | Tibial nerve | Saphenous nerve
a: Anterior tibial artery | Posterior tibial artery | Fibular (peroneal) artery | Fibular artery
v: Great saphenous vein
b: Tibia | Fibula | Head of fibula
j: Interosseous membrane [lower]
= ankle | Ankle
m: Calcaneal (Achilles) tendon | Tibialis posterior tendon | Flexor digitorum longus tendon
n: Tibial nerve | Lateral calcaneal branches of sural nerve
a: Posterior tibial artery
b: Lateral malleolus | Medial malleolus | Talus | Calcaneus
j: Anterior inferior tibiofibular ligament | Anterior talofibular ligament | Anterior tibiofibular ligament | Calcaneofibular ligament | Deltoid (medial collateral) ligament of the ankle | Medial (deltoid) ligament | Posterior tibiofibular ligament | Flexor retinaculum of the foot | Inferior extensor retinaculum | Inferior fibular (peroneal) retinaculum | Superior fibular (peroneal) retinaculum
= foot | Foot
m: Abductor digiti minimi [lower] | Abductor hallucis | Adductor hallucis | Adductor hallucis (transverse head) | Oblique head of adductor hallucis | Transverse head of adductor hallucis | Dorsal interossei of the foot | Extensor digitorum brevis | Extensor hallucis brevis | Flexor digiti minimi brevis | Flexor digiti minimi [lower] | Flexor digitorum brevis | Flexor digitorum longus tendon | Flexor hallucis brevis | Medial head of flexor hallucis brevis | Lumbricals of the foot | Plantar interossei | Quadratus plantae
n: Intermediate dorsal cutaneous nerve | Lateral dorsal cutaneous nerve | Medial dorsal cutaneous nerve | Lateral plantar nerve | Medial plantar nerve | Lateral calcaneal branches of sural nerve
a: Deep plantar arch | Deep plantar artery | Dorsal metatarsal arteries | Dorsalis pedis artery | Lateral plantar artery | Medial plantar artery | Plantar metatarsal artery
b: Calcaneus | Fifth metatarsal | First metatarsal | Navicular | Talus | Tuberosity of 5th metatarsal
j: Plantar calcaneonavicular (spring) ligament

## thorax | Thorax
= heart | Heart
m: Papillary muscles
n: Cardiac plexus
o: Fibrous ring of the atrioventricular and arterial orifices | Anterior interventricular sulcus | Posterior interventricular sulcus | Coronary sulcus | Aortic valve | Apex of the heart | Chordae tendineae | Cusps of the pulmonary valve | Diaphragmatic part of the pericardium | Pericardial fold | Eustachian valve | Thebesian valve | Fossa ovalis | Heart | Interatrial septum | Interventricular septum | Left atrium | Left auricle | Left ventricle | Right atrium | Right auricle | Right ventricle | Mitral valve | Mitral valve (left atrioventricular orifice) | Tricuspid valve | Tricuspid valve (right atrioventricular orifice) | Pulmonary valve | Semilunar valves
= coronary | Coronary vessels
a: Circumflex artery | Circumflex coronary artery | Coronary vessels | Left anterior descending (anterior interventricular) artery | Left coronary artery | Right coronary artery | Septal branches of the left anterior descending artery
v: Anterior cardiac veins | Coronary sinus | Great cardiac vein | Middle cardiac vein
= lungs | Lungs, airways and pleura
a: Left pulmonary artery | Right pulmonary artery | Pulmonary artery | Pulmonary trunk
v: Left inferior pulmonary vein | Pulmonary vein | Pulmonary veins
o: Anterior basal segment, left lower lobe | Anterior basal segment, right lower lobe | Anterior basal segmental bronchus, left lower lobe | Anterior basal segmental bronchus, right lower lobe | Anterior segment, left upper lobe | Anterior segment, right upper lobe | Anterior segmental bronchus, left upper lobe | Anterior segmental bronchus, right upper lobe | Apical segment, right upper lobe | Apical segmental bronchus, right upper lobe | Apicoposterior segment, left upper lobe | Apicoposterior segmental bronchus, left upper lobe | Inferior lingular bronchus, left upper lobe | Inferior lingular segment, left upper lobe | Lateral basal segment, left lower lobe | Lateral basal segment, right lower lobe | Lateral basal segmental bronchus, left lower lobe | Lateral basal segmental bronchus, right lower lobe | Lateral segment, right middle lobe | Lateral segmental bronchus, right middle lobe | Medial basal segmental bronchus, left lower lobe | Medial basal segmental bronchus, right lower lobe | Medial segment, right middle lobe | Medial segmental bronchus, right middle lobe | Posterior basal segment, left lower lobe | Posterior basal segment, right lower lobe | Posterior basal segmental bronchus, left lower lobe | Posterior basal segmental bronchus, right lower lobe | Posterior segment, right upper lobe | Posterior segmental bronchus, right upper lobe | Superior lingular bronchus, left upper lobe | Superior lingular segment, left upper lobe | Superior segment, left lower lobe | Superior segment, right lower lobe | Superior segmental bronchus, left lower lobe | Superior segmental bronchus, right lower lobe | Bronchi | Carina of the trachea | Costal pleura | Parietal pleura | Reflection of the diaphragmatic pleura | Left lung with bronchopulmonary segments | Right lung with bronchopulmonary segments | Left main bronchus | Right main bronchus | Right lower lobe bronchus | Lower lobe of left lung | Lower lobe of right lung | Lung | Middle lobe of right lung | Middle lobe of the right lung | Superior (upper) lobe of the left lung | Upper lobe of left lung | Upper lobe of right lung | Trachea
= mediastinum | Mediastinum and great vessels
n: Phrenic nerve | Vagus nerve | Vagus nerve (CN X) | Left vagus nerve | Recurrent laryngeal nerve | Sympathetic trunk | Cardiac plexus
a: Aorta | Arch of the aorta | Ascending aorta | Descending thoracic aorta | Thoracic aorta | Brachiocephalic trunk | Costocervical trunk | Thyrocervical trunk | Left subclavian artery | Right subclavian artery | Right common carotid artery | Left common carotid artery | Pulmonary trunk | Left pulmonary artery | Right pulmonary artery | Pulmonary artery
v: Azygos vein | Left brachiocephalic vein | Subclavian vein | Superior vena cava | Inferior vena cava
j: Ligamentum arteriosum
o: Oesophagus | Thymus | Trachea | Carina of the trachea
= chestwall | Chest wall and diaphragm
m: Diaphragm | External intercostal muscles | External intercostals | Intercostal muscles | Serratus anterior | Subclavius
n: Intercostal nerve | Phrenic nerve
a: Intercostal arteries | Intercostal artery | Intercostal artery and vein | Internal thoracic artery
b: Costal cartilage | Fifth rib | First rib | Twelfth rib | Ribs with costal cartilage | Sternum | Twelfth thoracic vertebra | First thoracic vertebra
j: Pectoral fascia
o: Oesophageal opening
= breast | Breast
j: Suspensory (Cooper's) ligaments | Pectoral fascia
o: Areola | Areolar glands (of Montgomery) | Axillary tail (of Spence) | Connective tissue and fat | Fat | Glandular lobe | Lactiferous duct | Lactiferous ducts | Lactiferous sinus | Lobe of the mammary gland | Lobule of the mammary gland | Medial part of the breast | Nipple | Skin

## abdomen | Abdomen
= abwall | Abdominal wall and groin
m: External oblique | Internal oblique | Rectus abdominis | Transversus abdominis | Cremaster
n: Genitofemoral nerve
a: Inferior epigastric artery | Internal thoracic artery
j: Inguinal ligament | Pectineal part of the inguinal ligament | Femoral canal | Vascular lacuna | Thoracolumbar fascia
= stomach | Stomach and duodenum
m: Circular muscular fibres | Longitudinal muscle fibres | Oblique muscular fibres | Tunica muscularis
n: Left vagus nerve
a: Left gastric artery | Right gastric artery | Left gastroepiploic artery | Right gastroepiploic artery | Gastroduodenal artery | Inferior pancreaticoduodenal artery | Coeliac trunk
j: Greater omentum | Lesser sac | Peritoneum
o: Cardia of stomach | Cardiac orifice | Duodenum | Enlarged microscopic gastric glands | Fundus | Gastric canal | Gastric folds (rugae) | Gastric mucous membrane | Greater curvature | Lesser curvature | Longitudinal fold of the duodenum | Pylorus | Stomach | Submucosa | Oesophagus | Oesophageal opening
= bowel | Small and large bowel
a: Superior mesenteric artery | Inferior mesenteric artery | Ileocolic artery | Middle colic artery | Superior rectal artery
v: Superior mesenteric vein | Inferior mesenteric vein
j: Transverse mesocolon | Greater omentum | Peritoneum
o: Appendix | Vermiform appendix | Ascending colon | Transverse colon | Descending colon | Sigmoid colon | Caecum | Duodenum | Ileocecal valve | Ileocaecal valve | Ileum | Jejunum | Large intestine | Small intestine | Taenia coli | Rectum
= liver | Liver, gallbladder and bile ducts
a: Common hepatic artery | Hepatic artery | Coeliac trunk
v: Hepatic portal vein | Portal vein
j: Round ligament of the liver
o: Bile duct | Common bile duct | Common hepatic duct | Cystic duct | Left hepatic duct | Gallbladder | Fossa for the gallbladder | Liver | Caudate lobe (segment I) | Caudate lobe of the liver | Left liver fissure | Left lobe of the liver | Portal fissure (porta hepatis) | Quadrate lobe of the liver | Right lobe of the liver
= pancreas | Pancreas and spleen
a: Splenic artery | Gastroduodenal artery | Inferior pancreaticoduodenal artery | Coeliac trunk
v: Splenic vein
o: Accessory pancreatic duct | Main pancreatic duct | Pancreas | Spleen
= kidney | Kidneys, ureters and adrenals
a: Arcuate artery | Branch of the renal artery | Interlobular artery | Left renal artery | Renal artery
v: Arcuate vein | Interlobular vein | Left renal vein | Right renal vein | Renal vein
o: Adrenal glands | Left suprarenal gland | Suprarenal gland | Cortical column | Cut face of the kidney | Fat in the renal sinus | Kidney | Left kidney | Right kidney | Minor calyx | Renal cortex | Renal medulla | Renal papilla and papillary ducts | Renal pelvis | Renal pyramid | Ureter | Ureteric orifice
= postwall | Back of the abdomen
m: Psoas major | Psoas minor | Quadratus lumborum | Iliacus | Diaphragm
n: Femoral nerve | Genitofemoral nerve | Obturator nerve | Lateral cutaneous nerve of the thigh | Sympathetic trunk
a: Abdominal aorta | Aortic bifurcation | Coeliac trunk | Superior mesenteric artery | Inferior mesenteric artery | Common iliac artery | Left renal artery | Renal artery | Testicular artery
v: Inferior vena cava | Testicular vein | Hepatic portal vein | Portal vein | Splenic vein | Superior mesenteric vein | Inferior mesenteric vein | Left renal vein | Right renal vein | Renal vein | Common iliac vein
b: First lumbar vertebra | Second lumbar vertebra

## pelvis | Pelvis
= pbones | Pelvic bones, vessels and nerves
m: Obturator internus | Piriformis
n: Sacral plexus | Obturator nerve
a: Common iliac artery | External iliac artery | Internal iliac artery | Inferior gluteal artery | Internal pudendal artery | Obturator artery | Superior gluteal artery | Superior rectal artery
v: Common iliac vein | External iliac vein | Internal iliac vein
b: Body of L5 at the sacral promontory | Fifth lumbar vertebra | Coccygeal vertebrae | Coccyx | Ilium | Ischial spine | Ischial tuberosity | Ischium | Pubis | Sacral promontory | Sacral vertebrae | Sacrum
j: Pubic symphysis | Sacrospinous ligament | Sacrotuberous ligament | Obturator membrane
= pfloor | Pelvic floor and perineum
m: Bulbospongiosus | Coccygeus | Deep transverse perineal muscle | Deep transverse perineal muscle and perineal membrane | External anal sphincter | Iliococcygeus | Ischiocavernosus | Levator ani | Levator ani (iliococcygeus) | Pubococcygeus | Superficial transverse perineal
a: Internal pudendal artery
j: Perineal membrane
o: Bulb of vestibule | Greater vestibular gland (Bartholin's gland)
= bladder | Bladder and urethra
m: Detrusor
a: Superior vesical artery
o: Apex of the bladder | Bladder neck | External opening of urethra | External urethral orifice | Internal urethral orifice | Mucous coat | Muscular layer | Prostatic part of the urethra | Trigone | Trigone of the bladder | Ureter | Ureteral orifice | Ureteric orifice | Urethra | Urethral crest | Urinary bladder | Urinary fundus
= rectum | Rectum and anal canal
m: External anal sphincter | Levator ani | Levator ani (iliococcygeus) | Pubococcygeus
a: Superior rectal artery
j: Rectouterine pouch
o: Rectum
= male | Male reproductive organs
m: Cremaster
a: Testicular artery
v: Pampiniform plexus | Testicular vein
o: Corpus cavernosum | Corpus spongiosum | Ductus (vas) deferens | Ductus deferens | Epididymis | Glans penis | Head of the epididymis | Inferior end of testis | Superior end of testis | Penis | Prepuce | Prostate | Prostatic part of the urethra | Urethral crest | Seminal vesicle | Seminal vesicles | Testis
= female | Female reproductive organs
a: Uterine artery
v: Uterine vein
j: Broad ligament of the uterus | Ovarian ligament | Rectouterine fold | Rectouterine pouch | Round ligament of the uterus
o: Ampulla of the uterine tube | Ampulla of uterine tube | Bulb of vestibule | Cervix | Cervix of the uterus | Clitoris | External opening of vagina | External os of the uterus | Fimbriae of the uterine tube | Fimbriae of uterine tube | Fornix of the vagina | Fundus of the uterus | Greater vestibular gland (Bartholin's gland) | Isthmus of uterine tube | Labium majus | Labium minus | Left ovary | Lower uterine segment | Ovary | Posterior fornix (top of the vagina) | Uterine horn (cornu) | Uterine tube | Uterus | Vagina | Vestibule of vagina

## head | Head and neck
= face | Face and scalp
m: Buccinator | Depressor anguli oris | Depressor labii inferioris | Frontal belly of occipitofrontalis | Frontalis (occipitofrontalis) | Levator labii superioris alaeque nasi | Levator labii superioris | Mentalis | Nasalis | Occipital belly of occipitofrontalis | Orbicularis oculi | Orbital part of orbicularis oculi muscle | Palpebral part of orbicularis oculi muscle | Orbicularis oris | Platysma | Risorius | Zygomaticus major | Zygomaticus minor
n: Buccal branch of the facial nerve | Facial nerve (CN VII) | Facial nerve at the parotid gland | Marginal mandibular branch of the facial nerve | Posterior auricular nerve | Zygomatic branch of the facial nerve | Greater occipital nerve | Lesser occipital nerve
a: Angular artery | Facial artery | Occipital artery | Posterior auricular artery | Superficial temporal artery | Supratrochlear artery | Transverse facial artery
v: Facial vein | Retromandibular vein
o: Scalp
= skull | Skull and its openings
a: Middle meningeal artery | Branch of middle meningeal artery
b: Basilar part of occipital bone | Coronal suture | Cribriform plate | Cribriform plate of ethmoid bone | Crista galli | Ethmoid bone | Foramen caecum of the skull | Foramen lacerum | Foramen ovale | Foramen rotundum | Foramen spinosum | Frontal bone | Greater palatine foramen | Groove for the middle meningeal artery | Hypoglossal canal | Hypophysial fossa (sella turcica) | Infraorbital foramen | Internal acoustic meatus | Jugular fossa | Lacrimal bone | Lambdoid suture | Mandible | Mastoid process | Maxilla | Mental foramen | Nasal bone | Occipital bone | Optic canal | Palatine bone | Parietal bone | Perpendicular plate of ethmoid bone | Pterion | Pyramid of the petrous part of the temporal bone | Skull bone | Sphenoid bone | Sphenopalatine foramen | Squamosal suture | Squamous part of occipital bone | Styloid process | Stylomastoid foramen | Temporal bone | Vomer | Zygomatic bone
= eye | Eye and orbit
m: Ciliary muscle | Inferior oblique | Inferior rectus | Lateral rectus | Levator palpebrae superioris | Medial rectus | Ocular muscles | Orbicularis oculi | Orbital part of orbicularis oculi muscle | Palpebral part of orbicularis oculi muscle | Superior oblique | Superior rectus | Tendon of superior oblique muscle
n: Ciliary nerves entering the sclera | Long and short ciliary nerves | Ophthalmic nerve (CN V1) | Optic nerve | Optic nerve (CN II) | Optic nerve sheath joining the sclera
a: Ophthalmic artery | Retinal artery | Supratrochlear artery
v: Retinal vein | Vorticose vein
b: Floor of orbit | Lacrimal bone | Nasolacrimal canal | Optic canal | Orbit
o: Choroid | Ciliary body | Corona ciliaris | Cornea | Eyeball | Eyeball and sclera | Iris | Lacrimal canaliculi | Lacrimal gland | Lacrimal sac | Superior part of the lacrimal sac | Opening of the nasolacrimal duct | Lens | Macula | Orbital fat | Retina | Sclera | Vitreous body | Vitreous humour
= ear | Ear
m: Tensor tympani
n: Chorda tympani | Cochlear branch of the vestibulocochlear nerve | Cochlear nerve | Facial nerve in the facial canal | Intermediate nerve of the facial nerve | Vestibular branch of the vestibulocochlear nerve | Vestibulocochlear nerve | Vestibulocochlear nerve (CN VIII) | Vestibulocochlear and facial nerves
b: Anterior limb of stapes | Anterior process of malleus | Base of stapes | Crus of stapes | Head of stapes | Stapes | Handle of malleus | Head of malleus | Lateral process of malleus | Malleus | Malleus and incus | Neck of malleus | Incus | Lenticular process of incus | Long limb of incus | Short limb of incus | Mastoid air cells | Mastoid process | Osseous spiral lamina | Tympanic ring (bony) | Internal acoustic meatus | Temporal bone | Pyramid of the petrous part of the temporal bone
o: Ampulla of semicircular duct | Anterior bony ampulla | Lateral bony ampulla | Posterior bony ampulla | Bony ampulla of anterior semicircular canal | Bony ampulla of lateral semicircular canal | Bony ampulla of posterior semicircular canal | Anterior semicircular canal | Lateral semicircular canal | Posterior semicircular canal | Semicircular canals | Antihelix | Antitragus | Auditory tube | Auricle | Basal turn of the cochlea | Middle turn (2nd turn) of cochlea | Upper turn of cochlea | Cochlea | Cochlear duct | Cochlear promontory | Crus of antihelix | External acoustic meatus | External ear | Helix | Intertragic notch | Lobule of auricle | Middle ear | Opening of the auditory tube in the middle ear | Oval window | Round window | Saccule | Scala tympani | Scala vestibuli | Scapha | Spiral organ (of Corti) | Tragus | Triangular fossa of antihelix | Tympanic annulus | Tympanic cavity | Tympanic membrane | Utricle | Vestibule | Vestibule and semicircular canals
= nose | Nose and sinuses
m: Nasalis
n: Anterior ethmoidal nerve | Nasopalatine nerve | Pterygopalatine ganglion | Olfactory nerves | Olfactory nerve (CN I)
b: Bony nasal septum | Cribriform plate | Cribriform plate of ethmoid bone | Inferior nasal concha | Middle nasal concha | Superior nasal concha | Lateral nasal cartilage | Nasal bone | Nasal cartilages | Nasal septum | Perpendicular plate of ethmoid bone | Septal cartilage | Septal cartilage of the nose | Sphenopalatine foramen | Uncinate process | Vomer | Ethmoid bone | Nasolacrimal canal
o: Ethmoid bulla | Ethmoid sinus | Ethmoidal air cells | Frontal sinus | Inferior nasal meatus | Middle nasal meatus | Superior nasal meatus | Maxillary sinus | Nasal cavity | Nasal vestibule | Opening of ethmoid sinus | Opening of the frontal sinus | Opening of the nasolacrimal duct | Sphenoid sinus and internal carotid artery | Sphenoidal sinus
= mouth | Mouth, tongue and salivary glands
m: Genioglossus | Geniohyoid | Hyoglossus | Intrinsic muscles of the tongue | Mylohyoid | Styloglossus | Buccinator
n: Chorda tympani | Greater palatine nerve | Hypoglossal nerve | Lingual nerve | Palatine nerves | Nasopalatine nerve | Inferior alveolar nerve
a: Greater palatine artery | Lingual artery
b: Greater palatine foramen | Hard palate | Incisor tooth | Molar tooth | Palatine bone
j: Lingual septum
o: Apex of the tongue | Buccal mucosa | Filiform papillae | Foramen caecum of the tongue | Fungiform papillae | Mucosa of hard palate | Parotid duct | Parotid gland | Soft palate | Sublingual gland | Submandibular gland | Tongue | Uvula | Vallate papillae | Palatine tonsil
= jaw | Jaw and infratemporal fossa
m: Lateral pterygoid | Medial pterygoid | Masseter | Temporalis
n: Inferior alveolar nerve | Lingual nerve | Mandibular nerve (CN V3) | Chorda tympani | Maxillary nerve (CN V2) | Pterygopalatine ganglion
a: Maxillary artery | Middle meningeal artery
b: Coronoid process of mandible | Head of mandible | Mandible | Mental foramen | Neck of mandible
j: Articular disc of temporomandibular joint
= pharynx | Pharynx
m: Inferior constrictor of the pharynx | Inferior pharyngeal constrictor | Superior constrictor of the pharynx | Stylopharyngeus
n: Glossopharyngeal nerve (CN IX)
o: Laryngopharynx | Opening of the auditory tube in the nasopharynx | Palatine tonsil | Pharyngeal recess | Pharyngeal tonsil | Piriform recess | Salpingopharyngeal fold | Soft palate | Uvula | Epiglottic vallecula | Oesophagus
= larynx | Larynx and trachea
m: Aryepiglottic | Cricothyroid | Deep part of thyroarytenoid muscle | External part of thyroarytenoid muscle | Lateral cricoarytenoid | Oblique arytenoid | Pars obliqua of cricothyroid muscle | Pars recta of cricothyroid muscle | Posterior crico-arytenoid | Posterior cricoarytenoid | Thyroarytenoid | Thyroepiglottic | Trachealis | Transverse arytenoid | Vocalis
n: Recurrent laryngeal nerve | Superior laryngeal nerve
a: Superior laryngeal artery
b: Arytenoid cartilage | Corniculate cartilage | Cricoid cartilage | Cuneiform cartilage | Epiglottic cartilage | Inferior cornu of thyroid cartilage | Superior cornu of thyroid cartilage | Thyroid cartilage | Tracheal cartilage | Hyoid bone | Body of hyoid bone | Greater cornu of hyoid bone | Lesser cornu of hyoid bone
j: Annular ligament of trachea | Cricothyroid joint capsule | Cricothyroid ligament | Cricotracheal ligament | Hyoepiglottic ligament | Lateral part of the thyrohyoid membrane | Median cricothyroid ligament | Median cricothyroid ligament (membrane) | Median thyrohyoid ligament | Thyroepiglottic ligament | Thyrohyoid ligament | Thyrohyoid membrane
o: Aryepiglottic fold | Epiglottic vallecula | Epiglottis | Laryngeal inlet | Laryngeal ventricle | Larynx | Membranous posterior wall of the trachea | Mucosa of trachea | Trachea | Vestibular fold | Vocal fold | Piriform recess
= thyroid | Thyroid and parathyroids
m: Sternothyroid
n: Recurrent laryngeal nerve | Superior laryngeal nerve
a: Inferior thyroid artery | Superior thyroid artery | Thyrocervical trunk
o: Inferior parathyroid gland | Superior parathyroid gland | Thyroid gland
= neck | Neck muscles, vessels and nerves
m: Anterior scalene | Digastric (anterior belly) | Digastric | Middle scalene | Scalenus medius | Posterior scalene | Omohyoid | Platysma | Splenius capitis | Sternocleidomastoid | Sternohyoid | Sternothyroid | Stylohyoid | Thyrohyoid | Longus colli | Mylohyoid | Geniohyoid | Attachment of sternocleidomastoid | Attachment of sternohyoid | Attachment of omohyoid | Levator scapulae
n: Accessory nerve | Accessory nerve (CN XI) | Great auricular nerve | Greater occipital nerve | Lesser occipital nerve | Supraclavicular nerve | Transverse cervical nerve | Cervical nerve [head] | Upper trunk of the brachial plexus | Hypoglossal nerve | Vagus nerve | Vagus nerve (CN X) | Left vagus nerve | Phrenic nerve
a: Common carotid artery | Left common carotid artery | Right common carotid artery | External carotid artery | Internal carotid artery | Subclavian artery | Left subclavian artery | Right subclavian artery | Brachiocephalic trunk | Superior thyroid artery | Lingual artery | Facial artery | Occipital artery | Thyrocervical trunk | Costocervical trunk | Vertebral artery
v: Deep cervical vein | External jugular vein | Right internal jugular vein | Internal jugular vein | Superior bulb of internal jugular vein | Subclavian vein | Retromandibular vein
b: Hyoid bone | Body of hyoid bone | Greater cornu of hyoid bone | Lesser cornu of hyoid bone

## neuro | Brain and spinal cord
= hemispheres | Cerebral hemispheres
o: Broca's area (inferior frontal gyrus) | Cerebral cortex | Cerebrum | Cingulate gyrus | Corpus callosum | Body of the corpus callosum | Genu of corpus callosum | Rostrum of corpus callosum | Splenium of corpus callosum | Cuneus | Frontal lobe | Grey matter of the frontal lobe | White matter of frontal lobe | Insula | Lateral sulcus | Occipital lobe | Paracentral lobule | Parahippocampal gyrus | Parietal lobe | Postcentral gyrus | Precentral gyrus | Superior temporal gyrus | Temporal lobe | Optic radiation
= deepbrain | Deep brain and pituitary
o: Amygdala | Anterior commissure | Posterior commissure | Anterior lobe of the pituitary gland | Posterior lobe of the pituitary gland | Pituitary gland | Body of the fornix | Column of fornix | Crus of the fornix | Fornix | Caudate nucleus | Head of caudate nucleus | Tail of caudate nucleus | Globus pallidus | Putamen | Hippocampus | Hypothalamus | Internal capsule | Interthalamic adhesion | Lateral geniculate body | Mamillary body | Mammillary body | Medial thalamus | Thalamus | Thalamus and hypothalamus | Pineal body | Pineal gland | Septum pellucidum | Optic radiation
= brainstem | Brainstem and cerebellum
o: Arbor vitae | Cerebellar hemisphere | Cerebellum | Cerebral peduncle | Inferior colliculus | Inferior colliculus (tectum) | Superior colliculus | Tectum of midbrain | Medulla oblongata | Medullary body of the cerebellum | Medullary pyramid | Pyramid of the medulla | Midbrain | Midbrain tegmentum | Middle cerebellar peduncle | Superior cerebellar peduncle | Olive | Pons | Red nucleus | Superior (anterior) medullary velum | Vermis of cerebellum | Vermis of the cerebellum
= cranialn | Cranial nerves
n: Abducens nerve (CN VI) | Accessory nerve | Accessory nerve (CN XI) | Facial nerve (CN VII) | Glossopharyngeal nerve (CN IX) | Hypoglossal nerve | Hypoglossal nerve (CN XII) | Oculomotor nerve (CN III) | Olfactory bulb | Olfactory bulb (CN I) | Olfactory nerve (CN I) | Olfactory nerve and tract | Olfactory nerves | Olfactory tract (CN I) | Optic chiasm | Optic nerve | Optic nerve (CN II) | Trigeminal ganglion | Trigeminal nerve | Trigeminal nerve (CN V) | Ophthalmic nerve (CN V1) | Maxillary nerve (CN V2) | Mandibular nerve (CN V3) | Trochlear nerve (CN IV) | Vagus nerve | Vagus nerve (CN X) | Left vagus nerve | Vestibulocochlear and facial nerves | Vestibulocochlear nerve | Vestibulocochlear nerve (CN VIII) | Intermediate nerve of the facial nerve
= brainvessels | Brain arteries and venous sinuses
a: Anterior cerebral artery | Anterior inferior cerebellar artery | Basilar artery | Cerebellar arteries | Internal carotid artery | Labyrinthine artery | Middle cerebral artery | Middle meningeal artery | Posterior cerebral artery | Posterior communicating artery | Posterior inferior cerebellar artery | Superior cerebellar artery | Vertebral artery
v: Cavernous sinus | Inferior petrosal sinus | Superior petrosal sinus | Inferior sagittal sinus | Superior sagittal sinus | Intercavernous sinus | Occipital sinus | Sigmoid sinus | Sigmoid sinus and internal jugular vein junction | Straight sinus | Transverse sinus
= csf | Ventricles, CSF and meninges
j: Dura mater | Falx cerebri | Leptomeninges | Pia mater | Tentorium cerebelli | Spinal arachnoid mater | Spinal dura mater
o: Anterior horn of lateral ventricle | Posterior horn of lateral ventricle | Lateral ventricle | Lateral ventricle and choroid plexus | Arachnoid granulations | Cerebral aqueduct | Fourth ventricle | Third ventricle | Interventricular foramen | Subarachnoid space
= cord | Spinal cord and spinal nerves
n: Anterior (ventral) root | Cauda equina | Coccygeal nerves | Dorsal root ganglion | Spinal (dorsal root) ganglion | Eight cervical nerves | Five lumbar nerves | Five sacral nerves | Twelve thoracic nerves
a: Anterior spinal artery
v: Internal vertebral venous plexus
j: Filum terminale | Spinal arachnoid mater | Spinal dura mater
o: Anterior (ventral) horn | Conus medullaris | Gracile fasciculus | Intermediolateral nucleus (lateral horn) | Lateral corticospinal tract | Lateral spinothalamic tract | Posterior spinocerebellar tract | Cervical region of spinal cord | Lumbar region of spinal cord | Thoracic region of spinal cord | Spinal cord
= spine | Vertebral column and deep back
m: Longissimus (erector spinae) | Multifidus | Splenius capitis | Splenius cervicis
v: Internal vertebral venous plexus
b: Atlas | Atlas (C1) | Axis | Axis (C2) | Fifth cervical vertebra | Seventh cervical vertebra | First thoracic vertebra | Twelfth thoracic vertebra | First lumbar vertebra | Second lumbar vertebra | Fifth lumbar vertebra | Body of L5 at the sacral promontory | Sacrum | Sacral vertebrae | Coccyx | Coccygeal vertebrae
j: Intervertebral disc L4/L5 | Ligamentum flavum | Posterior longitudinal ligament | Thoracolumbar fascia

## same | One structure, more than one name
Accessory nerve = Accessory nerve (CN XI)
Adductor hallucis = Adductor hallucis (transverse head) | Transverse head of adductor hallucis | Oblique head of adductor hallucis
Abductor digiti minimi (hand) = Abductor digiti minimi [upper]
Abductor digiti minimi (foot) = Abductor digiti minimi [lower]
Flexor digiti minimi (hand) = Flexor digiti minimi [upper] | Flexor digiti minimi muscle of the hand
Flexor digiti minimi brevis (foot) = Flexor digiti minimi [lower] | Flexor digiti minimi brevis
Interosseous membrane of the forearm = Interosseous membrane [upper]
Interosseous membrane of the leg = Interosseous membrane [lower]
Ampulla of the uterine tube = Ampulla of uterine tube
Anterior superior iliac spine (ASIS) = Anterior superior iliac spine
Atlas (C1) = Atlas
Axis (C2) = Axis
Biceps brachii = Biceps brachii (long head) | Long head of biceps brachii | Tendon of biceps brachii at the elbow
Common fibular (peroneal) nerve = Common fibular nerve
Deep branch of the ulnar nerve = Deep branch of ulnar nerve
Deltoid = Deltoid (middle fibres)
Digastric = Digastric (anterior belly)
Ductus (vas) deferens = Ductus deferens
Fibular (peroneal) artery = Fibular artery
Fibularis (peroneus) longus = Fibularis longus
Fimbriae of the uterine tube = Fimbriae of uterine tube
Hypoglossal nerve = Hypoglossal nerve (CN XII)
Inferior colliculus = Inferior colliculus (tectum)
Intercostal arteries = Intercostal artery
Lactiferous ducts = Lactiferous duct
Levator ani = Levator ani (iliococcygeus)
Lumbricals of the hand = Lumbrical | Lumbricals
Median cricothyroid ligament = Median cricothyroid ligament (membrane)
Middle lobe of the right lung = Middle lobe of right lung
Mitral valve = Mitral valve (left atrioventricular orifice)
Tricuspid valve = Tricuspid valve (right atrioventricular orifice)
Olfactory nerve (CN I) = Olfactory nerves
Olfactory bulb = Olfactory bulb (CN I)
Olfactory tract = Olfactory tract (CN I) | Olfactory nerve and tract
Optic nerve = Optic nerve (CN II)
Pisiform = Pisiform bone
Seminal vesicles = Seminal vesicle
Trigeminal nerve = Trigeminal nerve (CN V)
Facial nerve = Facial nerve (CN VII) | Facial nerve at the parotid gland | Facial nerve in the facial canal
Vagus nerve = Vagus nerve (CN X) | Left vagus nerve
Vestibulocochlear nerve = Vestibulocochlear nerve (CN VIII)
Ulnar (medial) collateral ligament = Ulnar collateral ligament
Vermis of the cerebellum = Vermis of cerebellum
Anterior tibiofibular ligament = Anterior inferior tibiofibular ligament
Appendix = Vermiform appendix
Caudate lobe of the liver = Caudate lobe (segment I)
Common bile duct = Bile duct
Cervix of the uterus = Cervix
Circumflex artery = Circumflex coronary artery
Cribriform plate = Cribriform plate of ethmoid bone
Deep transverse perineal = Deep transverse perineal muscle and perineal membrane
Descending thoracic aorta = Thoracic aorta
Dorsal interossei of the hand = Dorsal interossei
External intercostals = External intercostal muscles
Portal vein = Hepatic portal vein
Septal cartilage of the nose = Septal cartilage
Ileocaecal valve = Ileocecal valve
Mammillary body = Mamillary body
Posterior cricoarytenoid = Posterior crico-arytenoid
Medial epicondyle of the humerus = Medial epicondyle
Palmar digital arteries = Palmar digital artery | Proper palmar digital artery
Pulmonary veins = Pulmonary vein | Left inferior pulmonary vein
Pulmonary artery = Left pulmonary artery | Right pulmonary artery
Trigone of the bladder = Trigone
Renal artery = Left renal artery
Renal vein = Left renal vein | Right renal vein
Kidney = Left kidney | Right kidney
Suprarenal gland = Left suprarenal gland
Ovary = Left ovary
Subclavian artery = Left subclavian artery | Right subclavian artery
Common carotid artery = Left common carotid artery | Right common carotid artery
Internal jugular vein = Right internal jugular vein
Triceps brachii = Long head of triceps
Coracoclavicular ligament = Conoid part of coracoclavicular ligament | Trapezoid part of coracoclavicular ligament | Coracoclavicular ligament (trapezoid part)
Annular pulleys = Annular pulley | A1 annular pulley and fibrous digital sheath | A3 annular pulley
Cruciate (cruciform) pulleys = Cruciate (cruciform) pulley | Cruciform ligaments
Biceps femoris = Biceps femoris (long head) | Long head of biceps femoris muscle | Short head of biceps femoris muscle
Gastrocnemius = Lateral head of gastrocnemius muscle | Medial head of gastrocnemius muscle
Flexor hallucis brevis = Medial head of flexor hallucis brevis
Lateral (fibular) collateral ligament = Fibular (lateral) collateral ligament
Medial (tibial) collateral ligament = Tibial (medial) collateral ligament
Medial (deltoid) ligament of the ankle = Medial (deltoid) ligament | Deltoid (medial collateral) ligament of the ankle
Upper lobe of left lung = Superior (upper) lobe of the left lung
Lobe of the mammary gland = Glandular lobe
External urethral orifice = External opening of urethra
Ureteric orifice = Ureteral orifice
Coccyx = Coccygeal vertebrae
Sacrum = Sacral vertebrae
Frontal belly of occipitofrontalis = Frontalis (occipitofrontalis)
Orbicularis oculi = Orbital part of orbicularis oculi muscle | Palpebral part of orbicularis oculi muscle
Middle meningeal artery = Branch of middle meningeal artery
Vitreous body = Vitreous humour
Long and short ciliary nerves = Ciliary nerves entering the sclera
Cochlear nerve = Cochlear branch of the vestibulocochlear nerve
Bony ampulla of the anterior semicircular canal = Bony ampulla of anterior semicircular canal | Anterior bony ampulla
Bony ampulla of the lateral semicircular canal = Bony ampulla of lateral semicircular canal | Lateral bony ampulla
Bony ampulla of the posterior semicircular canal = Bony ampulla of posterior semicircular canal | Posterior bony ampulla
Ethmoidal air cells = Ethmoid sinus
Inferior constrictor of the pharynx = Inferior pharyngeal constrictor
Cricothyroid = Pars obliqua of cricothyroid muscle | Pars recta of cricothyroid muscle
Thyroarytenoid = Deep part of thyroarytenoid muscle | External part of thyroarytenoid muscle
Middle scalene = Scalenus medius
Pineal gland = Pineal body
Medullary pyramid = Pyramid of the medulla
Dorsal root ganglion = Spinal (dorsal root) ganglion

## order | Put in order
+ Arteries from the heart to the deep palm of the right hand | axilla, arm, forearm, hand
+ Arteries from the forearm to a fingertip | forearm, hand
+ Arteries from the abdomen to the top of the foot | thigh, knee, leg, foot
+ Arteries from the thigh to the deep sole | leg, ankle, foot
+ Arteries from the thigh to the lateral side of the heel | leg, ankle
+ Arteries from the aorta to the left half of the greater curvature | stomach, pancreas
+ Arteries from the aorta to the penis or clitoris | pfloor, male, female
+ Arteries from the neck to the artery that bleeds in an extradural haematoma | jaw, skull, brainvessels
+ Arteries from the neck to the vessel behind most posterior nosebleeds | jaw, nose
+ Blood from the outer side of the foot to the pelvis, by the surface route | leg, knee
+ A clot from a deep calf vein to the lung | leg, lungs
+ Blood from a right intercostal space to the heart | mediastinum, chestwall
+ Blood from a lower left intercostal space to the heart | mediastinum, chestwall
+ Oxygenated blood from the placenta to the baby's head | heart, mediastinum
+ Blood from the upper rectum to the liver | rectum, bowel
+ Blood from the lower anal canal to the heart | rectum, pbones
+ Portal blood's way round a scarred liver, through the oesophagus | liver, stomach
+ Blood from the left testis to the heart | male, postwall
+ Blood from the orbit to the neck, through the skull | brainvessels, eye
+ Infection from the upper lip to the brain's venous sinuses | face, brainvessels
+ The nerve route from the thigh to the first web space of the foot | leg, foot
+ Course of the pudendal nerve, which hooks round the pinned ligament | pfloor, pbones
+ Sympathetic route from the brain to the pupil | eye, neck
+ Nerves that fan out of the pinned gland, from the top down | face, mouth
+ The visual pathway, from the eye to the cortex | cranialn, eye, hemispheres
+ The path of smell, from the nose to the cortex | cranialn, nose
+ The path of hearing, from the ear to the cortex | ear, brainstem
+ The motor pathway, from the brain to a muscle | hemispheres, cord
+ Lymph from the big toe to the blood | foot, leg, thigh
+ Lymph from the little finger, to the nodes round the pinned artery and beyond | hand, axilla
+ Urine, from the kidney to the outside | kidney, bladder
+ Structures at the front of the wrist, from the thumb side to the little finger side | wrist
+ Layers a chest drain passes through, to the space inside the pinned layer | lungs, chestwall
+ Organs of the female pelvis, from front to back | female, bladder, rectum
+ Organs of the male pelvis, from front to back | male, bladder, rectum
+ The front of the neck in the midline, from the top down | larynx, neck
+ Teeth of one half of the pinned bone, from the midline back | mouth
+ Layers from the insula to the middle of the brain | deepbrain, hemispheres
+ Nerves in the side wall of the pinned sinus, from the top down | brainvessels, cranialn
