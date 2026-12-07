import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Share, StyleSheet, useWindowDimensions, View } from 'react-native';

import { BeltBadge } from '@/components/belt-badge';
import { ThemedText } from '@/components/themed-text';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ListItem } from '@/components/ui/list-item';
import { Notice } from '@/components/ui/notice';
import { QuickAction, QuickActionGrid } from '@/components/ui/quick-action';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { Stat, StatGrid } from '@/components/ui/stat';
import { EmptyState } from '@/components/ui/states';
import { FontFamily, MaxContentWidth, Spacing, withAlpha } from '@/constants/theme';
import { useAcademy } from '@/features/academies/active-academy';
import {
  roleLabels,
  useBelts,
  useDashboard,
  useMembers,
  useMyMemberships,
  useReviewMembership,
} from '@/features/academies/api';
import { useAnnouncements, useEvents } from '@/features/community/api';
import { useQuizAssignments } from '@/features/content/api';
import {
  useMyStudents,
  useStudentBalances,
  useStudentProgressList,
  useStudents,
} from '@/features/students/api';
import { trainingTime } from '@/features/students/helpers';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/lib/auth';
import {
  formatDateTime,
  formatLongDate,
  formatMoney,
  fullName,
  todayIn,
  weekdayNames,
  weekdayOf,
} from '@/lib/format';

export default function HomeScreen() {
  const { isStaff } = useAcademy();
  return isStaff ? <StaffHome /> : <MemberHome />;
}

// ---------------------------------------------------------------------------
// Profesor / instructor
// ---------------------------------------------------------------------------

function StaffHome() {
  const { academy } = useAcademy();
  const dashboard = useDashboard(academy.id);
  const stats = dashboard.data;

  return (
    <Screen safeArea="none" refreshing={dashboard.isRefetching} onRefresh={dashboard.refetch}>
      <WelcomeCard />

      <StatGrid>
        <Stat label="Alumnos activos" value={stats?.active_students ?? '—'} />
        <Stat label="Asistencias este mes" value={stats?.attendance_this_month ?? '—'} />
        <Stat label="Ingresos del mes" value={stats ? formatMoney(stats.income_this_month) : '—'} />
        <Stat label="Por cobrar" value={stats ? formatMoney(stats.pending_amount) : '—'} />
      </StatGrid>

      {stats?.overdue_students ? (
        <Notice
          tone="danger"
          icon="alert-circle"
          title={
            stats.overdue_students === 1
              ? '1 alumno con pagos atrasados'
              : `${stats.overdue_students} alumnos con pagos atrasados`
          }
          message="Revisa los cobros pendientes"
          onPress={() => router.push('/payments')}
        />
      ) : null}

      <QuickActionGrid>
        <QuickAction
          primary
          icon="checkmark-done"
          title="Tomar asistencia"
          onPress={() => router.push('/classes')}
        />
        <QuickAction
          icon="qr-code"
          title="QR de asistencia"
          onPress={() => router.push('/classes/qr')}
        />
        <QuickAction
          icon="person-add"
          title="Nuevo alumno"
          onPress={() => router.push('/students/new')}
        />
        <QuickAction
          icon="megaphone"
          title="Publicar noticia"
          onPress={() => router.push('/news/new')}
        />
      </QuickActionGrid>

      <PendingApprovals />
      <UpcomingEvents />
    </Screen>
  );
}

/** Saludo con la fecha y el código para invitar alumnos, sobre el panel índigo. */
function WelcomeCard() {
  const theme = useTheme();
  const { academy } = useAcademy();
  const { session } = useAuth();
  const today = todayIn(academy.timezone);
  const firstName = (session?.user.user_metadata.full_name as string | undefined)?.split(' ')[0];

  function share() {
    Share.share({
      message:
        `Únete a ${academy.name} en la app de la academia. ` +
        `Crea tu cuenta y usa el código ${academy.join_code}.`,
    });
  }

  return (
    <Card tone="ink">
      <View style={styles.welcome}>
        <ThemedText type="small" style={{ color: theme.onInkSecondary }}>
          {weekdayNames[weekdayOf(today)]} {formatLongDate(today)}
        </ThemedText>
        <ThemedText type="display" style={{ color: theme.onInk }}>
          {firstName ? `Hola, ${firstName}` : 'Hola'}
        </ThemedText>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Compartir el código para invitar alumnos: ${academy.join_code}`}
        onPress={share}
        style={({ pressed }) => [
          styles.codeRow,
          { backgroundColor: withAlpha('#FFFFFF', pressed ? 0.14 : 0.08) },
        ]}>
        <View style={styles.flex}>
          <ThemedText type="caption" style={{ color: theme.onInkSecondary }}>
            Código de invitación
          </ThemedText>
          <ThemedText selectable style={[styles.code, { color: theme.onInk }]}>
            {academy.join_code}
          </ThemedText>
        </View>
        <View style={[styles.shareButton, { backgroundColor: theme.onInk }]}>
          <Ionicons name="share-outline" size={18} color={theme.ink} />
          <ThemedText type="smallBold" style={{ color: theme.ink }}>
            Compartir
          </ThemedText>
        </View>
      </Pressable>
    </Card>
  );
}

/** Solicitudes de ingreso y fichas pendientes de aprobar. */
function PendingApprovals() {
  const { academy, isOwner } = useAcademy();
  const { data: members } = useMembers(academy.id);
  const { data: students } = useStudents(academy.id);
  const review = useReviewMembership();

  const requests = (members ?? []).filter(
    (m) => m.status === 'pending' && (isOwner || m.role === 'student' || m.role === 'guardian'),
  );
  // Fichas pendientes de personas cuya membresía ya está activa (ej. un apoderado agregó otro hijo).
  const pendingUserIds = new Set(requests.map((r) => r.user_id));
  const pendingRecords = (students ?? []).filter(
    (s) =>
      s.status === 'pending' &&
      !pendingUserIds.has(s.user_id ?? '') &&
      !pendingUserIds.has(s.guardian_user_id ?? ''),
  );

  if (!requests.length && !pendingRecords.length) return null;

  return (
    <Section title="Por aprobar">
      {requests.map((request) => {
        const records = (students ?? []).filter(
          (s) => s.user_id === request.user_id || s.guardian_user_id === request.user_id,
        );
        const isReviewing = review.isPending && review.variables?.membershipId === request.id;
        return (
          <View key={request.id} style={styles.request}>
            <ListItem
              title={request.profile?.full_name || 'Sin nombre'}
              subtitle={`${roleLabels[request.role]} · ${
                request.role === 'instructor'
                  ? 'Instructor'
                  : records.length
                    ? `Ficha: ${records.map(fullName).join(', ')}`
                    : 'Aún no completa la ficha'
              }`}
              onPress={records[0] ? () => router.push(`/students/${records[0].id}`) : undefined}
            />
            <View style={styles.actions}>
              <View style={styles.action}>
                <Button
                  title="Aprobar"
                  loading={isReviewing && review.variables?.approve}
                  disabled={isReviewing}
                  onPress={() => review.mutate({ membershipId: request.id, approve: true })}
                />
              </View>
              <View style={styles.action}>
                <Button
                  title="Rechazar"
                  variant="secondary"
                  loading={isReviewing && !review.variables?.approve}
                  disabled={isReviewing}
                  onPress={() => review.mutate({ membershipId: request.id, approve: false })}
                />
              </View>
            </View>
          </View>
        );
      })}
      {pendingRecords.map((student) => (
        <ListItem
          key={student.id}
          title={fullName(student)}
          subtitle="Ficha nueva por aprobar"
          left={<Avatar name={fullName(student)} photoPath={student.photo_path} />}
          onPress={() => router.push(`/students/${student.id}`)}
        />
      ))}
    </Section>
  );
}

function UpcomingEvents() {
  const { academy } = useAcademy();
  const { data: events } = useEvents(academy.id);
  const next = (events ?? []).slice(0, 3);

  return (
    <Section
      title="Próximos eventos"
      action={
        <Button title="Ver calendario" variant="ghost" onPress={() => router.push('/calendar')} />
      }>
      {next.length ? (
        next.map((event) => (
          <ListItem
            key={event.id}
            icon="calendar-clear"
            title={event.title}
            subtitle={formatDateTime(event.starts_at, academy.timezone)}
            onPress={() => router.push(`/events/${event.id}`)}
          />
        ))
      ) : (
        <EmptyState icon="calendar-outline" message="No hay eventos próximos." />
      )}
    </Section>
  );
}

// ---------------------------------------------------------------------------
// Alumno / apoderado
// ---------------------------------------------------------------------------

function MemberHome() {
  const theme = useTheme();
  const { academy, role } = useAcademy();
  const myStudents = useMyStudents(academy.id);
  const { data: progress } = useStudentProgressList(academy.id);
  const { data: balances } = useStudentBalances(academy.id);
  const { data: belts } = useBelts(academy.id);
  const { data: techniques } = useAnnouncements(academy.id, 'technique', 1);
  const { data: news } = useAnnouncements(academy.id, 'news', 3);
  const { data: events } = useEvents(academy.id);
  const { data: memberships } = useMyMemberships();
  const students = myStudents.data ?? [];
  const { data: quizzes } = useQuizAssignments({ studentIds: students.map((s) => s.id) });
  const today = todayIn(academy.timezone);

  const pendingAmount = students.reduce(
    (sum, s) => sum + (balances?.get(s.id)?.pending_amount ?? 0),
    0,
  );
  const pendingQuizzes = (quizzes ?? []).filter((q) => !q.submitted_at).length;
  const technique = techniques?.[0];
  const nextEvent = events?.[0];
  const otherPending = (memberships ?? []).some((m) => m.status === 'pending');

  return (
    <Screen safeArea="none" refreshing={myStudents.isRefetching} onRefresh={myStudents.refetch}>
      {students.map((student) => {
        const p = progress?.get(student.id);
        return (
          <RankCard
            key={student.id}
            name={fullName(student)}
            photoPath={student.photo_path}
            pending={student.status !== 'active'}
            trainingFor={trainingTime(student.joined_at, today)}
            classes={p?.total_classes ?? 0}
            belt={belts?.find((b) => b.id === p?.belt_id)}
            degree={p?.degree}
            onPress={() => router.push(`/students/${student.id}`)}
          />
        );
      })}

      <Button
        title="Marcar asistencia"
        icon="qr-code"
        size="lg"
        onPress={() => router.push('/checkin')}
      />
      {role === 'guardian' ? (
        <Button
          title={students.length ? 'Inscribir a otro hijo o hija' : 'Inscribir a mi hijo o hija'}
          icon="person-add-outline"
          variant="secondary"
          onPress={() => router.push({ pathname: '/students/new', params: { mode: 'guardian' } })}
        />
      ) : null}

      {pendingAmount > 0 ? (
        <Notice
          tone="danger"
          icon="wallet"
          title={`Tienes ${formatMoney(pendingAmount)} por pagar`}
          message="Ver el detalle de los cobros"
          onPress={() => router.push('/payments')}
        />
      ) : null}

      {pendingQuizzes ? (
        <Notice
          icon="school"
          title={
            pendingQuizzes === 1
              ? 'Tienes 1 prueba por responder'
              : `Tienes ${pendingQuizzes} pruebas por responder`
          }
          message="Respóndelas antes de tu próxima graduación"
          onPress={() => router.push('/quizzes')}
        />
      ) : null}

      {technique ? (
        <Section title="Técnica de la semana">
          <ThemedText type="heading">{technique.title}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {technique.body}
          </ThemedText>
        </Section>
      ) : null}

      {nextEvent ? (
        <Section title="Próximo evento">
          <ListItem
            icon="calendar-clear"
            title={nextEvent.title}
            subtitle={formatDateTime(nextEvent.starts_at, academy.timezone)}
            onPress={() => router.push(`/events/${nextEvent.id}`)}
          />
        </Section>
      ) : null}

      <Section
        title="Noticias"
        action={<Button title="Ver todas" variant="ghost" onPress={() => router.push('/news')} />}>
        {news?.length ? (
          news.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.news,
                index > 0 && [styles.newsDivider, { borderColor: theme.border }],
              ]}>
              <ThemedText style={styles.newsTitle}>{item.title}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" numberOfLines={3}>
                {item.body}
              </ThemedText>
            </View>
          ))
        ) : (
          <EmptyState icon="newspaper-outline" message="Aún no hay noticias." />
        )}
      </Section>

      {otherPending ? (
        <Button
          title="Tienes solicitudes pendientes en otra academia"
          variant="ghost"
          onPress={() => router.push('/academies/requests')}
        />
      ) : null}
    </Screen>
  );
}

type RankCardProps = {
  name: string;
  photoPath: string | null;
  pending: boolean;
  trainingFor: string;
  classes: number;
  belt: Parameters<typeof BeltBadge>[0]['belt'];
  degree: number | null | undefined;
  onPress: () => void;
};

/** Tarjeta principal del alumno: su cinturón dibujado a lo ancho, con los grados. */
function RankCard({
  name,
  photoPath,
  pending,
  trainingFor,
  classes,
  belt,
  degree,
  onPress,
}: RankCardProps) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  // Ancho del contenido menos el margen de la pantalla y el relleno de la tarjeta.
  const beltWidth = Math.min(width, MaxContentWidth) - Spacing.three * 2 - Spacing.four * 2;

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Ficha de ${name}`} onPress={onPress}>
      <Card tone="ink">
        <View style={styles.rankHeader}>
          <Avatar name={name} photoPath={photoPath} size={52} ring />
          <View style={styles.flex}>
            <ThemedText type="subtitle" numberOfLines={1} style={{ color: theme.onInk }}>
              {name}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.onInkSecondary }}>
              {pending ? 'Ficha pendiente de aprobación' : `Entrenando hace ${trainingFor}`}
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.onInkSecondary} />
        </View>

        {!pending ? (
          <>
            <View style={styles.rankBelt}>
              <BeltBadge belt={belt} degree={degree} width={beltWidth} animated showLabel={false} />
            </View>
            <View style={styles.rankFooter}>
              <View>
                <ThemedText type="number" style={{ color: theme.onInk }}>
                  {belt?.name ?? '—'}
                </ThemedText>
                <ThemedText type="caption" style={{ color: theme.onInkSecondary }}>
                  {degree ? `Cinturón · ${degree}° grado` : 'Cinturón'}
                </ThemedText>
              </View>
              <View style={styles.rankStat}>
                <ThemedText type="number" style={{ color: theme.onInk }}>
                  {classes}
                </ThemedText>
                <ThemedText type="caption" style={{ color: theme.onInkSecondary }}>
                  {classes === 1 ? 'Clase' : 'Clases'}
                </ThemedText>
              </View>
            </View>
          </>
        ) : null}
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  actions: { flexDirection: 'row', gap: Spacing.two },
  action: { flex: 1 },
  welcome: { gap: Spacing.one },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: 16,
    paddingVertical: 12,
    paddingLeft: Spacing.three,
    paddingRight: 12,
  },
  code: { fontFamily: FontFamily.displayHeavy, fontSize: 26, lineHeight: 30, letterSpacing: 3 },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  request: { gap: Spacing.one, paddingBottom: Spacing.two },
  rankHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  rankBelt: { marginVertical: Spacing.two },
  rankFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  rankStat: { alignItems: 'flex-end' },
  news: { gap: 2, paddingVertical: Spacing.one },
  newsDivider: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: Spacing.three },
  newsTitle: { fontFamily: FontFamily.semibold },
});
