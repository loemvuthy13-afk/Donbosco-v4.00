import React from 'react';
import { ShieldCheck, Award, Heart, Compass, History, Calendar, Landmark, Users, Target } from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../translations/translations';

interface AboutViewProps {
  currentLang: Language;
}

export const AboutView: React.FC<AboutViewProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl">
        <span className="px-3 py-1 bg-white/20 text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Landmark className="w-3.5 h-3.5" />
          <span>{currentLang === 'kh' ? 'អំពីសាលាដុនបូស្កូប៉ោយប៉ែត' : 'About Our School'}</span>
        </span>
        <h1 className={`text-3xl sm:text-4xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'សាលាដុនបូស្កូ ប៉ោយប៉ែត' : 'Don Bosco Poipet'}
        </h1>
        <p className={`text-xs sm:text-sm text-blue-100 max-w-3xl leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          Don Bosco Poipet is a non-profit educational institution managed by the Salesians of Don Bosco in Poipet, Banteay Meanchey Province. We provide free and affordable technical, vocational, and general education to empower youth in northwestern Cambodia.
        </p>
      </div>

      {/* History of Our School Section */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-8">
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-800 rounded-full text-xs font-bold uppercase">
            <History className="w-4 h-4 text-blue-600" />
            <span>{currentLang === 'kh' ? 'ប្រវត្តិសាលា' : 'School History'}</span>
          </div>
          <h2 className={`text-2xl sm:text-3xl font-black text-slate-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ប្រវត្តិ និងការកសាងសាលាដុនបូស្កូប៉ោយប៉ែត' : 'History & Background of Don Bosco Poipet'}
          </h2>
          <p className="text-xs text-slate-500 max-w-2xl">
            {currentLang === 'kh' 
              ? 'ដំណើរដើមទុន និងការលះបង់ដើម្បីកុមារ និងយុវជននៅតំបន់ព្រំដែនក្រុងប៉ោយប៉ែត' 
              : 'The story of transformation, hope, and social dedication to children and youth at the Cambodian border.'}
          </p>
        </div>

        {/* Narrative & Timeline Grid */}
        <div className="space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
          
          {/* Phase 1: Context before 1999 & Early Border Era */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 space-y-3">
            <div className="flex items-center gap-2 text-blue-900 font-extrabold text-sm sm:text-base border-b border-slate-200/80 pb-2">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                {currentLang === 'kh'
                  ? 'មុនឆ្នាំ ១៩៩៩ – ដើមទសវត្សរ៍ឆ្នាំ ២០០០៖ បរិបទ និងបញ្ហាប្រឈមនៅតាមព្រំដែន'
                  : 'Before 1999 – Early 2000s: Context & Border Challenges'}
              </span>
            </div>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'មុនឆ្នាំ ១៩៩៩ ប៉ោយប៉ែតគ្រាន់តែជាព្រៃមួយនៅចំកណ្តាលតំបន់ជម្លោះរវាងទ័ពព្រៃខ្មែរក្រហម ជំរុំជនភៀសខ្លួននៅប្រទេសថៃ និងកងកម្លាំងកម្ពុជា ដែលមានការគាំទ្រពីកងទ័ពវៀតណាម រហូតដល់កិច្ចព្រមព្រៀងសន្តិភាពក្នុងឆ្នាំ ១៩៨៧។'
                : 'Before 1999 Poipet was just a forest in the middle of what was a conflict area between the Khmer Rouge guerrillas, the refugee camps in Thailand and the Cambodian forces with the support of the Vietnamese army until the peace agreement in 1987.'}
            </p>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'កាស៊ីណូត្រូវបានសាងសង់នៅខាងព្រំដែនកម្ពុជា នៅច្រកចូលទីក្រុងអារញ្ញប្រាថេត ដោយសារកាស៊ីណូត្រូវបានហាមឃាត់នៅក្នុងប្រទេសថៃ។ ពួកវាបានក្លាយជាប្រភពការងារសម្រាប់យុវជនកម្ពុជារាប់រយនាក់ ក្នុងអំឡុងពេលដែលប្រទេសមានភាពក្រីក្រខ្លាំង។ ប៉ុន្តែកាស៊ីណូក៏បានទាក់ទាញគ្រួសារខ្មែរជាច្រើនពីទូទាំងប្រទេស ជាពិសេសកសិករដែលបានបោះបង់ចោលដីធ្លីរបស់ពួកគេ ដើម្បីស្វែងរកជីវិតដ៏ប្រសើរមួយ។ ជាលទ្ធផល នៅខាងក្រោយកាស៊ីណូដ៏ប្រណិតដែលមានប្រាក់រាប់ពាន់ដុល្លារនៅលើតុរាល់យប់ ប៉ោយប៉ែតបានរីកដុះដាលជាទីក្រុងសំណង់អនាធិបតេយ្យ។'
                : 'The casinos were built in the Cambodian side of the border, at the entrance of Aranyaprathet City, because casinos were banned in Thailand. They became a source of employment for hundreds of young Cambodians in a time of extreme poverty in the country. But the casinos atracted also many Cambodian families from all over Cambodia, especially farmers that abandoned their lands to follow the dream of a best life. As a result, at the back of the luxury casinos with thousand of dollars on the night tables, Poipet grew as a shanty town.'}
            </p>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'ភាពពិតនៃកុមារអនាថា ការជួញដូរមនុស្ស ពេស្យាចារកុមារ គ្រឿងញៀន កាំភ្លើង ការរំលោភបំពានលើកុមារ និងស្ត្រី ព្រមទាំងមេរោគអេដស៍ ក៏បានចាក់ឫសនៅក្នុងទីក្រុងថ្មីនេះផងដែរ។ ចំនួនប្រជាជនបានកើនឡើងយ៉ាងគួរឲ្យភ្ញាក់ផ្អើល រហូតដល់ជាង ៧០ ពាន់នាក់នៅត្រឹមឆ្នាំ ២០០៥។'
                : 'The reality of street children, human traffic, child prostitution, drugs, guns, child and women abuse and HIV set their tends in the new town as well. The population grew in a surprising way to reach more than 70 thousand persons by 2005.'}
            </p>
          </div>

          {/* Phase 2: Land Acquisition & Founding (2001 - 2002) */}
          <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 space-y-3">
            <div className="flex items-center gap-2 text-blue-900 font-extrabold text-sm sm:text-base border-b border-blue-200/80 pb-2">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                {currentLang === 'kh'
                  ? 'ឆ្នាំ ២០០១ – ២០០២៖ ការបង្កើត និងគម្រោងសង្គមដំបូង'
                  : '2001 – 2002: Founding & First Social Projects'}
              </span>
            </div>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'នៅខែវិច្ឆិកា ឆ្នាំ២០០១ មូលនិធិដុនបូស្កូកម្ពុជា បានទិញដីចំនួន ៣ហិកតា នៅប៉ោយប៉ែត ក្នុងគោលបំណងបើកគម្រោងសង្គមសម្រាប់កុមារ។ ការងារបានចាប់ផ្តើមនៅខែមីនា ឆ្នាំ២០០២ នៅពេលដែលរបងត្រូវបានសាងសង់ ហើយផ្ទៃដីត្រូវបានចាក់បំពេញ។ អ្នកស្ម័គ្រចិត្តមួយគូគឺ Bruno និង Catalina ត្រូវបានចាត់តាំងឱ្យដឹកនាំការងារសាងសង់ និងការងារសង្គមដើម្បីប្រមូលកុមារពីសហគមន៍ក្រីក្រនៅក្នុងក្រុងប៉ោយប៉ែត។'
                : 'In November 2001 the DBFC bought 3 hectares of land in Poipet with the intention of opening a social project for the attention of children. The works started in March 2002 when a fence was built and the land area was raised. A couple of volunteers, Bruno and Catalina, were in charged to lead the works of construction and the social work to gather the children from poor communities in Poipet.'}
            </p>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'នៅខែឧសភា ឆ្នាំ២០០២ ពួកគេបានបញ្ចប់ការសាងសង់ផ្ទះសំណាក់ និងឃ្លាំង ហើយកុមារ ៣០នាក់ បានមកស្នាក់នៅក្នុងទីតាំងនេះ។ នៅថ្ងៃទី៩ ខែធ្នូ ឆ្នាំ២០០២ ថ្នាក់រៀនបានចាប់ផ្តើមនៅមជ្ឈមណ្ឌលអក្ខរកម្មក្នុងអគារបណ្តោះអាសន្នមួយដែលមានកុមារ ៦០នាក់ ខណៈពេលដែលរដ្ឋាភិបាលសហរដ្ឋអាមេរិក តាមរយៈការិយាល័យសាឡេស៊ាន New Rochelle បានចាប់ផ្តើមកម្មវិធីផ្តល់អាហារដល់កុមារ ១ម៉ឺន៧ពាន់នាក់ មកពីតំបន់ប៉ោយប៉ែត។'
                : 'In May 2002 they finished the construction of the guest house and the store and 30 children came to live in the site. On 9 December 2002 classes started at the Literacy Center in a temporary building with 60 children, while the government of the United States, through the Salesian New Rochelle office began the Feeding Program to attend 17 thousand children from the Poipet area.'}
            </p>
          </div>

          {/* Phase 3: The Don Bosco Statue & Expansion (2003) */}
          <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100 space-y-3">
            <div className="flex items-center gap-2 text-indigo-900 font-extrabold text-sm sm:text-base border-b border-indigo-200/80 pb-2">
              <Calendar className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                {currentLang === 'kh'
                  ? 'ឆ្នាំ ២០០៣៖ និមិត្តសញ្ញានៃក្តីសង្ឃឹម និងការពង្រីក'
                  : '2003: Symbol of Hope & Expansion'}
              </span>
            </div>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'នៅថ្ងៃទី២១ ខែមករា ឆ្នាំ២០០៣ រូបសំណាករបស់លោកពុកដុនបូស្កូ បានមកដល់ទីតាំង។ ស្នាដៃសិល្បៈនេះត្រូវបានផលិតនៅប្រទេសថៃ ហើយដុនបូស្កូឱបកុមារាកម្ពុជាម្នាក់ និងកុមារីម្នាក់ ដែលកុមារីនេះមានពកូនតូចនៅខាងក្រោយខ្នង តាមប្រពៃណីកម្ពុជា។ ម៉ូដែលគឺកុមារមកពីផ្ទះស្នាក់នៅ។ រូបសំណាកនេះត្រូវបានគេចាត់ទុកថាជារូបភាពដ៏ស្រស់ស្អាតបំផុត និងមានអត្ថន័យបំផុតរបស់លោកពុកដុនបូស្កូនៅអាស៊ី។ ពីរបីថ្ងៃក្រោយមក នៅថ្ងៃទី៣១ អភិបាលខេត្តបន្ទាយមានជ័យ និងលោកអភិបាលព្រះសហគមន៍កាតូលិកប្រចាំខេត្តបាត់ដំបង បានបើកសម្ពោធមជ្ឈមណ្ឌលនេះជាផ្លូវការ។ នៅក្នុងខែកុម្ភៈ កុមារអនាថាតាមចិញ្ចើមផ្លូវចំនួន ១២នាក់ បានមកដល់មជ្ឈមណ្ឌលស្តារនីតិសម្បទា ដែលពួកគេមានកន្លែងស្នាក់នៅបណ្តោះអាសន្ននៅក្នុងឃ្លាំង ខណៈពេលដែលការងារសាងសង់ផ្ទះកុមារ និងមជ្ឈមណ្ឌលអក្ខរកម្មបានចាប់ផ្តើម (បន្ទប់រៀនចំនួន ៧ ផ្ទះបាយ និងសាលអាហារ)។'
                : 'On 21 January 2003 the statue of Don Bosco arrived to the site. The art was made in Thailand and Don Bosco hold a Cambodian boy and a girl, this last one with a baby at her back as it is tradition in Cambodia. The models were children from the Boarding House. The statue is considered one of the most beautiful and meaninful image of Don Bosco in Asia. Few days later, on 31rst, the governor of Banteay Meanchey Province and the Catholic Bishop of Battambang, opened officially the Center. In February twelve steet children arrived at the Recovery Home where they had temporary lodging in the store, while the works for the Children Home and the Literacy Center began (7 classrooms, kitchen and dinning hall.)'}
            </p>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'នៅខែមិថុនា ឆ្នាំ២០០៣ DBFC បានទិញដី ៣ហិកតាបន្ថែមទៀតសម្រាប់ការពង្រីកនាពេលអនាគតក្នុងការបណ្តុះបណ្តាលកសិកម្ម។ នៅខែបន្ទាប់ ការសាងសង់រោងជាងបច្ចេកទេស និងបន្ទប់កុំព្យូទ័រ/កាត់ដេរ បានចាប់ផ្តើម។ នៅខែសីហា ពួកគេបានចាប់ផ្តើមសាងសង់ផ្ទះក្រុមអ្នកបួសសាឡេស៊ាន។'
                : 'In June 2003 DBFC bought 3 hectares of land more for a future expansion in an agricultural training. The followin month the building of the technical workshops and the sewing/computers workshops began. In August they began the construction of the Salesian House.'}
            </p>
          </div>

          {/* Phase 4: Arrival of Salesians & Official Inauguration (2004 - Present) */}
          <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 space-y-3">
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm sm:text-base border-b border-emerald-200/80 pb-2">
              <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {currentLang === 'kh'
                  ? 'ឆ្នាំ ២០០៤ – បច្ចុប្បន្ន៖ ការសម្ពោធជាផ្លូវការ និងថ្នាក់ដឹកនាំ'
                  : '2004 – Present: Official Inauguration & Leadership'}
              </span>
            </div>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'នៅក្នុងខែមករា ឆ្នាំ២០០៤ អ្នកបួសសាឡេស៊ានដុនបូស្កូពីររូបដំបូង បានមកដល់ដើម្បីរស់នៅក្នុងមជ្ឈមណ្ឌលគឺ លោកពុក ចន វីស័រ (John Visser) និងលោកពុក រេណាតូ ថូរ៉េសាន (Renato Torresan)។ ប៊្រុយណូ និងកាតាលីណា បានផ្លាស់ទៅប្រទេសម៉ិកស៊ិក។ នៅខែកុម្ភៈ ការងារសាងសង់ត្រូវបានបញ្ចប់ស្របតាមផែនការដំបូង។'
                : 'In January 2004 the two first Salesians of Don Bosco arrived to live in the Center: Fr John Visser and Fr Renato Torresan. Bruno and Catalina moved to Mexico. In February the works of construction were finished according to the initial plans.'}
            </p>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'ជាចុងក្រោយ នៅថ្ងៃទី៧ ខែវិច្ឆិកា ឆ្នាំ២០០៤ ឯកឧត្តម ស ខេង ឧបនាយករដ្ឋមន្ត្រីនៃព្រះរាជាណាចក្រកម្ពុជា បានបើកសម្ពោធមជ្ឈមណ្ឌលដុនបូស្កូប៉ោយប៉ែតជាផ្លូវការ។ មនុស្សប្រមាណ ៣ពាន់នាក់បានចូលរួមក្នុងពិធីនេះ រួមទាំងម្ចាស់ជំនួយផងដែរ។'
                : 'Finally, on 7 November 2004 His Excellency Sar Kheng, Deputy Prime Minister of Cambodia, opened officialy the Don Bosco Center of Poipet. About 3 thousand persons attended the ceremony, including donors.'}
            </p>
            <p className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {currentLang === 'kh'
                ? 'នៅខែកញ្ញា ឆ្នាំ២០០៥ លោកពុក អាល់បេរ៉ូ រ៉ូដាស (Albeiro Rodas) បានមកជំនួសលោកពុក ថូរ៉េសាន ដែលបានផ្លាស់ទៅដុនបូស្កូភ្នំពេញ។ ក្នុងឆ្នាំ២០០៦ លោកពុក វីស័រ និងលោកពុក រ៉ូដាស ត្រូវបានផ្ទេរទៅដុនបូស្កូក្រុងព្រះសីហនុ ហើយលោកពុក ជេរ៉ាដ រ៉ាវ៉ាស្កូ (Gerard Ravasco) និងលោកពុក វ៉ាល់ទ័រ ប្រ៊ីហ្គោលីន (Valter Brigolin) បានមកបម្រើការងាររហូតដល់ឆ្នាំ២០០៨។ បច្ចុប្បន្ន មជ្ឈមណ្ឌលនេះស្ថិតនៅក្រោមការដឹកនាំរបស់លោកពុក រ៉ូអែល សូតូ (Roel Soto) ជាអធិការ និងលោកពុក ម៉ៃឃើល (Michael) ជាអ្នកគ្រប់គ្រង។'
                : 'In September 2005 Fr Albeiro Rodas came to reeplace Fr Torresan who went to Don Bosco Phnom Penh. In 2006 Fr Visser and Fr Rodas were moved to Don Bosco Sihanoukville and Fr Gerard Ravasco and Fr Valter Brigolin came to the work until 2008. Nowadays the house is under the leadership of Fr. Roel Soto (Rector) and Fr. Michael (Administrator).'}
            </p>
            <p className={`text-slate-500 italic ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh'
                ? 'នៅថ្ងៃទី៣១ ខែឧសភា ឆ្នាំ២០០៩ កម្មវិធីផ្តល់អាហារត្រូវបានផ្អាក។'
                : 'On 31rst May 2009 the Feeding Program was suspended.'}
            </p>
          </div>

        </div>
      </section>

      {/* Vision, Mission, Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ចក្ខុវិស័យ (Vision)' : 'Our Vision'}
          </h3>
          <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' 
              ? 'យើងស្រមៃមើលថាសាលាដុនបូស្កូប៉ោយប៉ែតជាសាលាដ៏ឆ្នើមមួយ ដែលផ្តល់នូវការអប់រំបឋម និងបច្ចេកទេសប្រកបដោយបរិយាបន្នដល់កុមារ និងយុវជនក្រីក្រ និងខ្វះខាតបំផុត តាមស្មារតីនៃប្រព័ន្ធការពាររបស់ដុនបូស្កូ ដែលប្រកបដោយសាមគ្គីភាព ការធ្វើជាគំរូ គំនិតច្នៃប្រឌិត និងការបង្កើតថ្មី ព្រមទាំងការយកចិត្តទុកដាក់ចំពោះបរិស្ថាន។'
              : 'We envision Don Bosco Poipet as an excellent school that provides a holistic basic and technical education to the poor and most in need in the spirit of the Preventive System of Don Bosco characterized by communion, role modeling, creativity and innovation, and care for the environment.'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'តើយើងជានរណា? (Who We Are)' : 'Who we are ?'}
          </h3>
          <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh'
              ? 'សាលាដុនបូស្កូប៉ោយប៉ែត គឺជាសាខារបស់មូលនិធិដុនបូស្កូកម្ពុជា «DBFC» ដែលបានមកដល់ប្រទេសកម្ពុជាតាំងពីឆ្នាំ ១៩៩១ ហើយបច្ចុប្បន្នត្រូវបានចុះបញ្ជីនៅតាមក្រសួងនានាជាអង្គការក្រៅរដ្ឋាភិបាលទាំងក្នុងស្រុក និងអន្តរជាតិ។ បេសកកម្មរបស់យើងតាំងពីពេលនោះ និងមកទល់បច្ចុប្បន្ន គឺជួយដល់កុមារ និងយុវជនក្រីក្រតាមរយៈការអប់រំនៅគ្រប់កម្រិត ចាប់ពីថ្នាក់មត្តេយ្យរហូតដល់វិទ្យាល័យ ព្រមទាំងការបណ្តុះបណ្តាលបច្ចេកទេសផងដែរ។'
              : 'Don Bosco Poipet is a branch of Don Bosco Foundation of Cambodia “DBFC” who arrived in Cambodia since 1991 and currently registered under various ministries as both Local and International NGO. Our mission since then and now are helping the poor children and young people through education in various level from Kindergarten till high school as well as technical training.'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'បេសកកម្មរបស់យើង (Our Mission)' : 'Our Mission'}
          </h3>
          <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh'
              ? 'បេសកកម្មរបស់យើងនៅសាលាដុនបូស្កូប៉ោយប៉ែត បានចាប់ផ្តើមនៅក្នុងឆ្នាំ ២០០២ ជាមួយនឹងមហិច្ឆតានាំយកកុមាររស់នៅលើផ្លូវថ្នល់នៅក្រុងតូចមួយនេះជាប់ព្រំដែនកម្ពុជា-ថៃ ឲ្យបានចូលរៀនឡើងវិញ។ បច្ចុប្បន្ន យើងកំពុងអនុវត្តកម្មវិធីផ្សេងៗដូចជា កម្មវិធីអាហារូបករណ៍ (មូលនិធិកុមារ) កន្លែងស្នាក់នៅសម្រាប់សិស្សក្រីក្រ កម្មវិធីសិក្សាចាប់ពីថ្នាក់ទី ១ ដល់ទី ១២ ព្រមទាំងវិទ្យាល័យបច្ចេកទេសជំនាញអគ្គិសនី និងកុំព្យូទ័រ។ សិស្សប្រមាណ ៥០០ នាក់ ទទួលបានអត្ថប្រយោជន៍ពីកម្មវិធីទាំងនេះជារៀងរាល់ឆ្នាំ។'
              : 'Our mission at Don Bosco Poipet is started in 2002 with ambition to bring back especially street children at this small town next to the boarder of Cambodia-Thailand to go to school. Currently, we are implementing various programs such as scholarship program known as children fund, boarder for poorer students, educational program from grade 1 to 12 as well as technical high school in Electrical and Computer Skill. Around 500 students benefit from these programs each year.'}
          </p>
        </div>
      </div>

      {/* Leadership & Salesian Community Profiles */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-8">
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-800 rounded-full text-xs font-bold uppercase">
            <Users className="w-4 h-4 text-indigo-600" />
            <span>{currentLang === 'kh' ? 'គណៈគ្រប់គ្រងសាលា' : 'School Leadership'}</span>
          </div>
          <h2 className={`text-2xl sm:text-3xl font-black text-slate-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ថ្នាក់ដឹកនាំ និងគណៈគ្រប់គ្រងដុនបូស្កូប៉ោយប៉ែត' : 'Salesian Leadership & Administration'}
          </h2>
          <p className="text-xs text-slate-500 max-w-2xl">
            {currentLang === 'kh'
              ? 'ដឹកនាំដោយស្មារតីលះបង់ និងការស្រឡាញ់កុមារ និងយុវជនតាមបែបដុនបូស្កូ'
              : 'Guided by devotion, service, and love for youth under the Preventive System of Saint John Bosco.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Fr. Roel Soto Card */}
          <div className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-6 space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-800 to-indigo-900 text-white font-black flex items-center justify-center text-xl shadow-md shrink-0">
                  RS
                </div>
                <div>
                  <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-md font-bold text-[10px] uppercase tracking-wider">
                    {currentLang === 'kh' ? 'អធិការសាលា' : 'Rector'}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-1">
                    Fr. Roel Soto
                  </h3>
                  <p className="text-xs text-blue-700 font-semibold">
                    {currentLang === 'kh' ? 'អធិការសាលាដុនបូស្កូប៉ោយប៉ែត' : 'Rector of Don Bosco Poipet'}
                  </p>
                </div>
              </div>

              <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh'
                  ? 'ដឹកនាំសហគមន៍សាលាដុនបូស្កូប៉ោយប៉ែត ក្នុងការចង្អុលបង្ហាញផ្លូវខាងវិញ្ញាណ និងការថែទាំសិស្សានុសិស្ស ព្រមទាំងពង្រឹងគុណភាពអប់រំ និងស្មារតីដុនបូស្កូ។'
                  : 'Leading the Salesian community at Don Bosco Poipet, guiding the pastoral direction, spiritual formation, and holistic educational vision of the center.'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/60 text-[11px] text-slate-500 flex items-center justify-between">
              <span className="font-semibold text-slate-700">Salesians of Don Bosco</span>
              <span className="bg-white px-2 py-1 rounded border border-slate-200">Community Leader</span>
            </div>
          </div>

          {/* Fr. Michael Profile Card */}
          <div className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-6 space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-800 to-blue-900 text-white font-black flex items-center justify-center text-xl shadow-md shrink-0 border-2 border-indigo-200">
                  <span className="z-0">FM</span>
                  <img
                    src="/fr_michael.jpg"
                    alt="Fr. Michael"
                    className="absolute inset-0 w-full h-full object-cover z-10"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 rounded-md font-bold text-[10px] uppercase tracking-wider">
                    {currentLang === 'kh' ? 'អ្នកគ្រប់គ្រងហិរញ្ញវត្ថុ និងរដ្ឋបាល' : 'Administrator'}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-1">
                    Fr. Michael
                  </h3>
                  <p className="text-xs text-indigo-700 font-semibold">
                    {currentLang === 'kh' ? 'អ្នកគ្រប់គ្រងហិរញ្ញវត្ថុ និងរដ្ឋបាលសាលា' : 'Administrator & Financial Manager'}
                  </p>
                </div>
              </div>

              <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh'
                  ? 'គ្រប់គ្រងកិច្ចការរដ្ឋបាលសាលា ហិរញ្ញវត្ថុ ហេដ្ឋារចនាសម្ព័ន្ធ កម្មវិធីអាហារូបករណ៍សម្រាប់សិស្សក្រីក្រ និងកិច្ចការស្នាក់នៅរបស់សិស្ស (Boarding House) នៅសាលាដុនបូស្កូប៉ោយប៉ែត។'
                  : 'Overseeing school administration, financial management, infrastructure development, social welfare projects, boarding house operations, and scholarship programs at Don Bosco Poipet.'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/60 text-[11px] text-slate-500 flex items-center justify-between">
              <span className="font-semibold text-slate-700">Salesians of Don Bosco</span>
              <span className="bg-white px-2 py-1 rounded border border-slate-200">Administration</span>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation & Quality Standards */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6">
        <h3 className={`text-xl font-bold text-center ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'ការទទួលស្គាល់ផ្លូវការ និងដៃគូអប់រំ' : 'Official Accreditations & Educational Partners'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-center">
          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
            <ShieldCheck className="w-8 h-8 text-blue-400 mx-auto" />
            <h4 className="font-bold text-white">MoEYS Cambodia</h4>
            <p className="text-slate-400 text-[11px]">Fully accredited by the Ministry of Education, Youth and Sport.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
            <Award className="w-8 h-8 text-indigo-400 mx-auto" />
            <h4 className="font-bold text-white">Don Bosco Foundation Cambodia</h4>
            <p className="text-slate-400 text-[11px]">Part of DBFC network empowering technical & vocational training.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
            <h4 className="font-bold text-white">Salesians of Don Bosco</h4>
            <p className="text-slate-400 text-[11px]">International educational foundation supporting youth development.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

