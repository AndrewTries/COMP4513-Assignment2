// Era object defined by supabase columns
type Era = {
    eraId: bigint;
    eraName: string | null;
    eraYears: bigint | null;
}

export default Era;