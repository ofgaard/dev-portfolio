import { Field, FieldContent, FieldDescription, FieldGroup, FieldSet, FieldLegend } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { sendEmail } from "@/app/actions/send-email"
import ContactForm from "./contact-form"

export default async function Contact() {

    return (
        <section id="contact" className="flex flex-col items-center p-8 w-full">
            <h2 className="text-3xl font-bold text-foreground mb-8">Get in Touch</h2>
               <div className="w-full max-w-2xl">
                <ContactForm />
               </div>

        </section>
    )
}

