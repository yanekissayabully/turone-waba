import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Политика конфиденциальности — Turone",
  description: 'Политика конфиденциальности ТОО "Turone"',
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Вернуться на главную
          </Link>
        </Button>

        <article className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold text-foreground mb-4">Политика конфиденциальности</h1>
          <p className="text-muted-foreground leading-relaxed mb-4">
              Компания: --- (далее — «Оператор») уважает право Пользователя на конфиденциальность и стремится защищать персональные данные, которые обрабатываются в рамках предоставления своих услуг.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Общие положения</h2>
            <p className="text-muted-foreground leading-relaxed">
              Настоящая Политика конфиденциальности действует в отношении всей информации, которую Оператор может получить о Пользователе во время использования сайта, сервисов и продуктов Оператора.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Состав персональных данных</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">Мы собираем следующие типы информации:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>ФИО</li>
              <li>Контактный номер телефона</li>
              <li>Адрес электронной почты</li>
              <li>Адрес доставки (при оформлении заказа)</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Собранные данные используются исключительно для обработки ваших запросов, улучшения качества наших услуг и
              информирования о специальных предложениях.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Согласие на обработку данных</h2>
            <p className="text-muted-foreground leading-relaxed">
              Передача своих данных через формы на сайте считается согласием Пользователя на обработку персональных данных.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Рассылка и уведомления</h2>
            <div className="text-muted-foreground leading-relaxed space-y-2">
              <p>
            Также Оператор имеет право направлять Пользователю уведомления о новых продуктах и
            услугах, специальных предложениях и различных событиях. Пользователь всегда может
            отказаться от получения информационных сообщений, направив Оператору письмо на адрес
            электронной почты&nbsp;
            <a href="mailto:info@royalflowers.kz" className="text-[#f05537] underline">
              info@turone.kz
            </a>{' '}
            с пометкой
            &nbsp;«Отказ от уведомлений о новых продуктах и услугах и специальных предложениях».
          </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Передача данных третьим лицам</h2>
            <div className="text-muted-foreground leading-relaxed space-y-2">
              <p>
                Персональные данные не передаются третьим лицам, кроме случаев, предусмотренных законодательством или необходимых для исполнения заказа (например, службе доставки).
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Хранение и защита</h2>
            <p className="text-muted-foreground leading-relaxed">
              Оператор применяет необходимые организационные и технические меры для защиты персональных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Изменения в политике</h2>
            <p className="text-muted-foreground leading-relaxed">
              Оператор оставляет за собой право вносить изменения в настоящую Политику. Актуальная редакция размещается на этой странице.
            </p>
          </section>

          <p className="text-sm text-muted-foreground mt-12">
            Последнее обновление: {new Date().toLocaleDateString("ru-RU")}
          </p>
        </article>
      </div>
    </main>
  )
}
