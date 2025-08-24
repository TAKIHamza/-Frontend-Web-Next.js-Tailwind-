import Image from 'next/image';

const MySection = () => {
  return (
    <section className="bg-white dark:bg-gray-900 text-right">
      <div className="gap-16 flex flex-col-reverse items-center justify-around py-8 px-4 mx-auto max-w-screen-xl lg:grid lg:grid-cols-2    lg:py-16 lg:px-6">
        <div className="font-light text-cyan-950 sm:text-lg dark:text-gray-400 md:w-96 lg:ml-24 ">
          <h2 className="mb-4 text-2xl font-semibold text-center font-serif text-sky-800 dark:text-white">
          جمعية إفسان لتزويد المياه الصالحة للشرب
</h2>
          <p className=" text-justify  font-serif ">
تعتبر جمعية إفسان لتزويد المياه الصالحة للشرب واحدة من الجمعيات الحيوية في خدمة سكان جماعة آيت أوم البخات. تأسست هذه الجمعية بهدف رئيسي يتمثل في توفير مياه الشرب النقية والآمنة لجميع سكان المنطقة، وضمان استدامة الموارد المائية المحلية.

من خلال جهودها المتواصلة، تعمل الجمعية على إدارة وصيانة البنية التحتية لشبكة المياه، بما في ذلك الآبار، والخزانات، والأنابيب. 
.تسعى الجمعية دائماً إلى تحسين خدماتها وتوسيع نطاقها لتشمل جميع الأحياء والقرى التابعة لجماعة آيت أوم البخات، وذلك من خلال مشاريع تطويرية متجددة وتمويلات مستدامة تهدف إلى تعزيز قدراتها التشغيلية وتلبية احتياجات السكان المتزايدة


تعتبر جمعية إفسان لتزويد المياه الصالحة للشرب نموذجاً رائعاً للعمل الجماعي والتعاون المجتمعي، حيث تساهم بفعالية في تحسين جودة حياة الأفراد وضمان صحة وسلامة المجتمع المحلي من خلال توفير مياه شرب نقية وآمنة.
          
          </p>
          
        </div>
        <div className="grid grid-cols-2 gap-4  mr-4">
          <Image className="w-full rounded-lg" src="/logo.webp" alt="office content 1" width={500} height={300} />
          <Image className="mt-4 w-full lg:mt-10 rounded-lg" src="/logo2.webp" alt="office content 2" width={500} height={300} />
        </div>
      </div>
    </section>
  );
};

export default MySection;
