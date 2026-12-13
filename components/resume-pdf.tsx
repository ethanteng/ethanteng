// Two fixed Letter pages built from lib/resume.json. Sizes are written in CSS
// px from the design (816×1056 at 96 dpi) and converted to PDF points.
import path from "node:path";
import {
  Document,
  Font,
  Link,
  Page,
  Rect,
  StyleSheet,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";
import {
  RESUME,
  pdfBullets,
  pdfContext,
  splitHighlights,
  type Role,
} from "@/lib/resume";

const fontDir = path.join(process.cwd(), "assets", "fonts");
Font.register({
  family: "Inter",
  fonts: [400, 500, 600, 700].map((fontWeight) => ({
    src: path.join(fontDir, `Inter-${fontWeight}.ttf`),
    fontWeight,
  })),
});
// Never hyphenate: words wrap whole, as in the browser.
Font.registerHyphenationCallback((word) => [word]);

const px = (n: number) => n * 0.75;

const C = {
  ink: "#14161c",
  primary: "#1f3fd1",
  muted: "#474b57",
  panel: "#f4f5f8",
  border: "#e4e6ec",
  input: "#d9dce4",
  marker: "#8a8f9c",
};

const s = StyleSheet.create({
  page: {
    paddingTop: px(52),
    paddingHorizontal: px(56),
    paddingBottom: px(44),
    fontFamily: "Inter",
    color: C.ink,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: px(20),
    borderBottomWidth: px(1.5),
    borderBottomColor: C.ink,
    borderBottomStyle: "solid",
  },
  nameRow: { flexDirection: "row", alignItems: "center" },
  name: {
    marginLeft: px(12),
    fontSize: px(38),
    lineHeight: 1.1,
    fontWeight: 700,
    letterSpacing: px(-1.4),
  },
  tagline: {
    marginTop: px(8),
    fontSize: px(15),
    lineHeight: 1.4,
    fontWeight: 600,
    color: C.primary,
  },
  intro: {
    marginTop: px(6),
    maxWidth: px(440),
    fontSize: px(13.5),
    lineHeight: 1.5,
    color: C.muted,
  },
  contact: { alignItems: "flex-end" },
  contactLine: {
    fontSize: px(12.5),
    lineHeight: 1.55,
    marginBottom: px(2),
    color: C.ink,
    textDecoration: "none",
  },
  stats: {
    flexDirection: "row",
    paddingVertical: px(14),
    borderRadius: px(10),
    backgroundColor: C.panel,
  },
  stat: { flex: 1, paddingHorizontal: px(16) },
  statDivider: {
    borderLeftWidth: px(1),
    borderLeftColor: C.input,
    borderLeftStyle: "solid",
  },
  statValue: {
    fontSize: px(22),
    lineHeight: 1.2,
    fontWeight: 700,
    letterSpacing: px(-0.6),
    color: C.primary,
  },
  statLabel: {
    marginTop: px(4),
    fontSize: px(12),
    lineHeight: 1.4,
    color: C.muted,
  },
  label: {
    fontSize: px(13),
    lineHeight: 1.4,
    fontWeight: 600,
    color: C.primary,
  },
  roleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  company: { fontSize: px(15.5), lineHeight: 1.4, fontWeight: 700 },
  title: { fontWeight: 500, color: C.muted },
  dates: { fontSize: px(12.5), lineHeight: 1.6, color: C.muted },
  context: {
    marginTop: px(6),
    fontSize: px(13.5),
    lineHeight: 1.5,
    color: C.muted,
  },
  bullets: { marginTop: px(6) },
  bulletRow: { flexDirection: "row", marginBottom: px(3) },
  bulletMarker: {
    width: px(18),
    fontSize: px(14),
    lineHeight: 1.5,
    color: C.marker,
  },
  bulletText: { flex: 1, fontSize: px(14), lineHeight: 1.5 },
  strong: { fontWeight: 600, color: C.primary },
  products: { flexDirection: "row", marginTop: px(10) },
  product: {
    flex: 1,
    paddingVertical: px(11),
    paddingHorizontal: px(12),
    borderRadius: px(8),
    backgroundColor: C.panel,
  },
  productName: { fontSize: px(13.5), fontWeight: 700, lineHeight: 1.4 },
  productDomain: {
    fontSize: px(11.5),
    fontWeight: 500,
    color: C.primary,
    textDecoration: "none",
  },
  productDescription: {
    marginTop: px(3),
    fontSize: px(12),
    lineHeight: 1.45,
    color: C.muted,
  },
  runningHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: px(12),
    borderBottomWidth: px(1.5),
    borderBottomColor: C.ink,
    borderBottomStyle: "solid",
  },
  runningName: { marginLeft: px(10), fontSize: px(14), fontWeight: 700 },
  runningMeta: { fontSize: px(12), color: C.muted },
  earlier: { fontSize: px(13.5), lineHeight: 1.5, color: C.muted },
  earlierLabel: { fontWeight: 600, color: C.ink },
  columns: { flexDirection: "row" },
  column: { flex: 1 },
  smallHeading: { fontSize: px(13), fontWeight: 700, lineHeight: 1.4 },
  smallText: { fontSize: px(13), lineHeight: 1.5, color: C.muted },
});

function Mark({ size }: { size: number }) {
  return (
    <Svg viewBox="0 0 3 3" width={px(size)} height={px(size)}>
      <Rect x={0} y={0} width={2} height={2} fill={C.ink} />
      <Rect x={1} y={1} width={2} height={2} fill={C.primary} />
      <Rect x={1} y={1} width={1} height={1} fill="#ffffff" />
    </Svg>
  );
}

function Rich({ text }: { text: string }) {
  return (
    <>
      {splitHighlights(text).map((part, i) =>
        part.highlight ? (
          <Text key={i} style={s.strong}>
            {part.text}
          </Text>
        ) : (
          part.text
        ),
      )}
    </>
  );
}

function RoleBlock({ role }: { role: Role }) {
  const bullets = pdfBullets(role);
  const showClients = role.clients && !role.pdf?.context;
  return (
    <View wrap={false}>
      <View style={s.roleHeader}>
        <Text style={s.company}>
          {role.company} <Text style={s.title}>· {role.title}</Text>
        </Text>
        <Text style={s.dates}>{role.dates}</Text>
      </View>
      <Text style={s.context}>
        {pdfContext(role)}
        {showClients ? ` Clients: ${role.clients!.join(", ")}.` : ""}
      </Text>
      {role.products && (
        <View style={s.products}>
          {role.products.map((product, i) => (
            <View
              key={product.name}
              style={[s.product, i > 0 ? { marginLeft: px(10) } : {}]}
            >
              <Text style={s.productName}>
                {product.name}{" "}
                <Link src={product.url} style={s.productDomain}>
                  {product.domain}
                </Link>
              </Text>
              <Text style={s.productDescription}>
                {product.pdfDescription ?? product.description}
              </Text>
            </View>
          ))}
        </View>
      )}
      {bullets.length > 0 && (
        <View style={s.bullets}>
          {bullets.map((bullet) => (
            <View key={bullet} style={s.bulletRow}>
              <Text style={s.bulletMarker}>•</Text>
              <Text style={s.bulletText}>
                <Rich text={bullet} />
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

// The page split is fixed by design: Ethan Teng Consulting and meez close
// page 1; everything from Postman on is page 2.
const PAGE_ONE_BEFORE = 1;

export function ResumePDF() {
  const { person, highlights, experience, skills, education, languages, featured } =
    RESUME;
  const { contact } = person;
  const pageOne = [
    ...experience.now,
    ...experience.before.slice(0, PAGE_ONE_BEFORE),
  ];
  const pageTwo = experience.before.slice(PAGE_ONE_BEFORE);

  return (
    <Document
      title={`${person.name} – Resume`}
      author={person.name}
      subject={person.pdf.tagline}
    >
      <Page size="LETTER" style={s.page}>
        <View style={s.header}>
          <View style={{ flex: 1, paddingRight: px(32) }}>
            <View style={s.nameRow}>
              <Mark size={26} />
              <Text style={s.name}>{person.name}</Text>
            </View>
            <Text style={s.tagline}>{person.pdf.tagline}</Text>
            <Text style={s.intro}>{person.pdf.intro}</Text>
          </View>
          <View style={s.contact}>
            <Link
              src={`mailto:${contact.email}`}
              style={[s.contactLine, { fontWeight: 600 }]}
            >
              {contact.email}
            </Link>
            <Link src={contact.phoneHref} style={s.contactLine}>
              {contact.phone}
            </Link>
            <Link src={contact.websiteHref} style={s.contactLine}>
              {contact.website}
            </Link>
            <Link src={contact.linkedinHref} style={s.contactLine}>
              {contact.linkedin}
            </Link>
            <Text style={[s.contactLine, { color: C.muted }]}>
              {contact.location}
            </Text>
          </View>
        </View>

        <View style={[s.stats, { marginTop: px(22) }]}>
          {highlights.map((item, i) => (
            <View
              key={item.value}
              style={[
                s.stat,
                i > 0 ? s.statDivider : { paddingLeft: px(18) },
                i === highlights.length - 1 ? { paddingRight: px(18) } : {},
              ]}
            >
              <Text style={s.statValue}>{item.value}</Text>
              <Text style={s.statLabel}>{item.pdfLabel}</Text>
            </View>
          ))}
        </View>

        <Text style={[s.label, { marginTop: px(26) }]}>Experience</Text>
        {pageOne.map((role, i) => (
          <View key={role.company} style={{ marginTop: px(i === 0 ? 14 : 22) }}>
            <RoleBlock role={role} />
          </View>
        ))}
      </Page>

      <Page size="LETTER" style={s.page}>
        <View style={s.runningHeader}>
          <View style={s.nameRow}>
            <Mark size={16} />
            <Text style={s.runningName}>{person.name}</Text>
          </View>
          <Text style={s.runningMeta}>
            <Link
              src={`mailto:${contact.email}`}
              style={{ color: C.muted, textDecoration: "none" }}
            >
              {contact.email}
            </Link>{" "}
            · Page 2 of 2
          </Text>
        </View>

        {pageTwo.map((role) => (
          <View key={role.company} style={{ marginTop: px(26) }}>
            <RoleBlock role={role} />
          </View>
        ))}
        <Text style={[s.earlier, { marginTop: px(20) }]}>
          <Text style={s.earlierLabel}>Earlier:</Text> {experience.earlier}
        </Text>

        <View
          style={{
            marginTop: px(26),
            paddingTop: px(20),
            borderTopWidth: px(1),
            borderTopColor: C.input,
            borderTopStyle: "solid",
          }}
        >
          <Text style={s.label}>Skills</Text>
          <View style={[s.columns, { marginTop: px(10) }]}>
            {skills.map((group, i) => (
              <View
                key={group.group}
                style={[s.column, i > 0 ? { marginLeft: px(24) } : {}]}
              >
                <Text style={s.smallHeading}>{group.group}</Text>
                <Text style={[s.smallText, { marginTop: px(4) }]}>
                  {group.pdfText}
                </Text>
              </View>
            ))}
          </View>

          <View
            style={[
              s.columns,
              {
                marginTop: px(18),
                paddingTop: px(18),
                borderTopWidth: px(1),
                borderTopColor: C.border,
                borderTopStyle: "solid",
              },
            ]}
          >
            <View style={s.column}>
              <Text style={s.label}>Education</Text>
              {education.map((item) => (
                <View key={item.school} style={{ marginTop: px(8) }}>
                  <Text style={s.smallHeading}>{item.school}</Text>
                  <Text style={s.smallText}>{item.pdfDetail ?? item.detail}</Text>
                </View>
              ))}
            </View>
            <View style={[s.column, { marginLeft: px(24) }]}>
              <Text style={s.label}>Languages</Text>
              <View style={{ marginTop: px(8) }}>
                {languages.map((language) => (
                  <Text
                    key={language.name}
                    style={{ fontSize: px(13), lineHeight: 1.6 }}
                  >
                    {language.name}{" "}
                    <Text style={{ color: C.muted }}>({language.level})</Text>
                  </Text>
                ))}
              </View>
            </View>
            <View style={[s.column, { marginLeft: px(24) }]}>
              <Text style={s.label}>Featured</Text>
              <Link
                src={featured.url}
                style={{
                  marginTop: px(8),
                  fontSize: px(13),
                  lineHeight: 1.5,
                  color: C.ink,
                  textDecoration: "none",
                }}
              >
                <Text style={{ fontWeight: 700 }}>
                  {featured.source} case study:
                </Text>{" "}
                <Text style={{ color: C.muted }}>
                  {featured.title.charAt(0).toLowerCase() + featured.title.slice(1)}
                </Text>
              </Link>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
