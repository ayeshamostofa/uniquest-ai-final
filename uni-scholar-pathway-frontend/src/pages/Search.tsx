
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search as SearchIcon } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import UniversityDetailsDialog from '@/components/UniversityDetailsDialog';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedField, setSelectedField] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [customFitScoreRange, setCustomFitScoreRange] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [fitScoreFilters, setFitScoreFilters] = useState<{ b90: boolean; b80: boolean; b70: boolean }>({ b90: false, b80: false, b70: false });
  const navigate = useNavigate();

  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchUniversities = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:3000/public/universities');
      if (!res.ok) throw new Error('Failed to load universities');
      const data = await res.json();
      setResults(data);
    } catch (e: any) {
      toast({ title: 'Error', description: e.message || 'Failed to load results', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUniversities();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const uniqueFields = useMemo(() => {
    const set = new Set<string>();
    results.forEach((r) => { 
      if (r.field && String(r.field).trim()) {
        set.add(String(r.field).trim()); 
      }
    });
    return Array.from(set).sort();
  }, [results]);

  const uniqueCountries = useMemo(() => {
    const set = new Set<string>();
    results.forEach((r) => { 
      if (r.country && String(r.country).trim()) {
        set.add(String(r.country).trim()); 
      }
    });
    return Array.from(set).sort();
  }, [results]);

  const uniqueTypes = useMemo(() => {
    const set = new Set<string>();
    results.forEach((r) => { 
      if (r.type && String(r.type).trim()) {
        set.add(String(r.type).trim()); 
      }
    });
    return Array.from(set).sort();
  }, [results]);

  const filteredResults = useMemo(() => {
    let list = results;

    // Type filter (public/private)
    if (selectedType && selectedType !== 'all') {
      list = list.filter((r) => String(r.type || '').toLowerCase() === selectedType.toLowerCase());
    }

    // Fit score filters
    const fitActive = fitScoreFilters.b90 || fitScoreFilters.b80 || fitScoreFilters.b70;
    const customRangeActive = customFitScoreRange.trim();
    
    if (fitActive || customRangeActive) {
      list = list.filter((r) => {
        const s = Number(r.fitScore || 0);
        
        // Check predefined ranges
        const in90 = fitScoreFilters.b90 && s >= 90 && s <= 100;
        const in80 = fitScoreFilters.b80 && s >= 80 && s <= 89;
        const in70 = fitScoreFilters.b70 && s >= 70 && s <= 79;
        
        // Check custom range
        let inCustomRange = false;
        if (customRangeActive) {
          const range = customFitScoreRange.split('-').map(n => Number(n.trim()));
          if (range.length === 2 && !isNaN(range[0]) && !isNaN(range[1])) {
            const min = Math.max(0, Math.min(range[0], range[1]));
            const max = Math.min(100, Math.max(range[0], range[1]));
            inCustomRange = s >= min && s <= max;
          }
        }
        
        return in90 || in80 || in70 || inCustomRange;
      });
    }

    // Country filter
    if (selectedCountry && selectedCountry !== 'all') {
      list = list.filter((r) => String(r.country || '').toLowerCase() === selectedCountry.toLowerCase());
    }

    // Field filter
    if (selectedField && selectedField !== 'all') {
      const fieldQuery = selectedField.replace('-', ' ').toLowerCase();
      list = list.filter((r) => String(r.field || '').toLowerCase().includes(fieldQuery));
    }

    // Search term
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      list = list.filter((r) =>
        String(r.name || '').toLowerCase().includes(q) ||
        String(r.description || '').toLowerCase().includes(q) ||
        String(r.location || '').toLowerCase().includes(q) ||
        String(r.field || '').toLowerCase().includes(q)
      );
    }

    return list;
  }, [results, fitScoreFilters, selectedCountry, selectedField, searchTerm, selectedType, customFitScoreRange]);

  const handleCustomFitScoreChange = (value: string) => {
    // Only allow numbers, hyphens, and spaces
    const cleaned = value.replace(/[^0-9\-\s]/g, '');
    setCustomFitScoreRange(cleaned);
  };

  const validateFitScoreRange = (range: string) => {
    if (!range.trim()) return true;
    const parts = range.split('-').map(n => Number(n.trim()));
    if (parts.length !== 2) return false;
    const [min, max] = parts;
    return !isNaN(min) && !isNaN(max) && min >= 0 && max <= 100 && min <= max;
  };

  const handleViewDetails = (result: any) => {
    console.log('View Details clicked for:', result.name);
    setSelectedUniversity(result);
    setIsDetailsOpen(true);
  };

  const handleSave = (result: any) => {
    console.log('Save clicked for:', result.name);
    toast({
      title: "Saved",
      description: `${result.name} has been saved to your favorites`,
    });
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedUniversity(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Explore Universities
          </h1>
          <p className="text-gray-600">
            Use our advanced filters to find opportunities that match your profile
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search Input */}
            <div className="lg:col-span-2">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search universities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 rounded-xl border-gray-200 focus:border-primary-500 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Field of Study */}
            <Select value={selectedField} onValueChange={setSelectedField}>
              <SelectTrigger className="h-12 rounded-xl border-gray-200">
                <SelectValue placeholder="Field of Study" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Fields</SelectItem>
                {uniqueFields.map((f) => (
                  <SelectItem key={f} value={f}>{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Country */}
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="h-12 rounded-xl border-gray-200">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {uniqueCountries.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Type */}
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="h-12 rounded-xl border-gray-200">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {uniqueTypes.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Search Button */}
            <Button className="h-12 bg-primary-600 hover:bg-primary-700 rounded-xl" onClick={fetchUniversities} disabled={loading}>
              <SearchIcon className="mr-2 h-5 w-5" />
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Refine Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Field of Study</h4>
                  <Select value={selectedField} onValueChange={setSelectedField}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="All Fields" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Fields</SelectItem>
                      {uniqueFields.map((f) => (
                        <SelectItem key={f} value={f}>{f}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Country</h4>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="All Countries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Countries</SelectItem>
                      {uniqueCountries.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Type</h4>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {uniqueTypes.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Fit Score</h4>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-primary-600"
                          checked={fitScoreFilters.b90}
                          onChange={(e) => setFitScoreFilters((p) => ({ ...p, b90: e.target.checked }))}
                        />
                        <span className="ml-2 text-sm">90-100%</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-primary-600"
                          checked={fitScoreFilters.b80}
                          onChange={(e) => setFitScoreFilters((p) => ({ ...p, b80: e.target.checked }))}
                        />
                        <span className="ml-2 text-sm">80-89%</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-primary-600"
                          checked={fitScoreFilters.b70}
                          onChange={(e) => setFitScoreFilters((p) => ({ ...p, b70: e.target.checked }))}
                        />
                        <span className="ml-2 text-sm">70-79%</span>
                      </label>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Custom Range (0-100)</label>
                      <Input
                        placeholder="e.g., 10-20"
                        value={customFitScoreRange}
                        onChange={(e) => handleCustomFitScoreChange(e.target.value)}
                        className={`mt-1 ${!validateFitScoreRange(customFitScoreRange) && customFitScoreRange.trim() ? 'border-red-500' : ''}`}
                      />
                      {!validateFitScoreRange(customFitScoreRange) && customFitScoreRange.trim() && (
                        <p className="text-xs text-red-500 mt-1">Invalid range. Use format: min-max (0-100)</p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">{loading ? 'Loading...' : `Showing ${filteredResults.length} results`}</p>
              <Select defaultValue="relevance">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="fit-score">Fit Score</SelectItem>
                  <SelectItem value="deadline">Deadline</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filteredResults.map((result) => (
              <Card key={result.id} className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-0">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{result.name}</h3>
                        <Badge className="rounded-full">{result.category || 'University'}</Badge>
                      </div>
                       <p className="text-gray-600 text-sm mb-2">{result.location}{result.country ? `, ${result.country}` : ''}</p>
                      <p className="text-gray-700 mb-4">{result.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className={`text-2xl font-bold ${
                        result.fitScore >= 90 ? 'text-success-600' : 
                        result.fitScore >= 80 ? 'text-accent-600' : 'text-gray-600'
                      }`}>
                        {result.fitScore}%
                      </div>
                      <p className="text-xs text-gray-500">Fit Score</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Field</p>
                      <p className="font-medium">{result.field || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Deadline</p>
                      <p className="font-medium text-accent-600">{result.deadline || 'N/A'}</p>
                    </div>
                    {result.tuitionFee != null && (
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Tuition Fee</p>
                        <p className="font-medium">${Number(result.tuitionFee).toLocaleString()}</p>
                      </div>
                    )}
                    {result.amount && (
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Amount</p>
                        <p className="font-medium text-success-600">{result.amount}</p>
                      </div>
                    )}
                    {result.acceptanceRate != null && (
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Acceptance</p>
                        <p className="font-medium">{result.acceptanceRate}%</p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      className="flex-1 bg-primary-600 hover:bg-primary-700 rounded-xl"
                      onClick={() => handleViewDetails(result)}
                    >
                      View Details
                    </Button>
                    <Button 
                      variant="outline" 
                      className="rounded-xl"
                      onClick={() => handleSave(result)}
                    >
                      Save
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* University Details Dialog */}
      <UniversityDetailsDialog 
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
        university={selectedUniversity}
      />
    </div>
  );
};

export default Search;
