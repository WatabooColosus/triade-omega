import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { triadeRouter } from "./triade-router";
import { webhooksRouter } from "./webhooks-router";
import { activationRouter } from "./activation-router";
import { liveConversationsRouter } from "./live-conversations-router";
import { manusRouter } from "./manus-router";
import { daemonControlRouter } from "./daemon-control-router";
import { auditCertificateRouter } from "./audit-certificate-router";
import { aiLearningRouter } from "./ai-learning-router";
import { iaRegistrationRouter } from "./ia-registration-router";

export const appRouter = router({
  system: systemRouter,
  activation: activationRouter,
  live: liveConversationsRouter,
  manus: manusRouter,
  daemonControl: daemonControlRouter,
  auditCertificate: auditCertificateRouter,
  aiLearning: aiLearningRouter,
  iaRegistration: iaRegistrationRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  triade: triadeRouter,
  webhooks: webhooksRouter,
});

export type AppRouter = typeof appRouter;
