export type LanguageCode = 'en' | 'zh-CN' | 'zh-TW' | 'es';

export interface Content {
    nav: {
        about: string;
        expertise: string;
        services: string;
        roots: string;
        contact: string;
    };
    hero: {
        tagline: string;
        title: string;
        subtitle: string;
        cta: string;
    };
    about: {
        title: string;
        p1: string;
        questions: string[];
        p2: string;
        highlight: string;
        p3: string;
    };
    bring: {
        title: string;
        cards: {
            title: string;
            desc: string;
        }[];
    };
    services: {
        title: string;
        intro: string;
        offerings: {
            title: string;
            tagline: string;
            desc: string;
            focus: string[];
            cta: string;
        }[];
        howWeWork: {
            title: string;
            points: string[];
            note: string;
        };
    };
    aiTool: {
        title: string;
        subtitle: string;
        placeholder: string;
        roleParent: string;
        roleEducator: string;
        button: string;
        resultQuestion: string;
        resultData: string;
        resultNote: string;
    };
    roots: {
        title: string;
        p1: string;
        p2: string;
        final: string;
    };
    contact: {
        title: string;
        subtitle: string;
        email: string;
        location: string;
        phone: string;
        linkedin: string;
        form: {
            name: string;
            email: string;
            subject: string;
            subjects: string[];
            message: string;
            submit: string;
            successTitle: string;
            successMsg: string;
        };
    };
    footer: {
        copyright: string;
    };
}
